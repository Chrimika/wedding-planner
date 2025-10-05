import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task, TaskCategory } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import TaskItem from '../components/TaskItem';
import { generateId } from '../utils/dateUtils';

interface TodoScreenProps {
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onAddTask: (task: Omit<Task, 'id'>) => void;
  onDeleteTask: (taskId: string) => void;
  isPremiumUser: boolean;
}

export default function TodoScreen({ 
  tasks, 
  onUpdateTask, 
  onAddTask, 
  onDeleteTask,
  isPremiumUser 
}: TodoScreenProps) {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    category: 'venue' as TaskCategory,
    priority: 'medium' as 'high' | 'medium' | 'low',
    dueDate: '',
    estimatedCost: 0,
  });

  const categories: (TaskCategory | 'all')[] = [
    'all', 'venue', 'catering', 'decoration', 'photography', 
    'music', 'attire', 'invitations', 'transportation', 'legal', 'honeymoon'
  ];

  const filteredTasks = selectedCategory === 'all' 
    ? tasks 
    : tasks.filter(task => task.category === selectedCategory);

  const completedTasks = filteredTasks.filter(task => task.completed).length;
  const totalTasks = filteredTasks.length;
  const progressPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const handleToggleComplete = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
      onUpdateTask({ ...task, completed: !task.completed });
    }
  };

  const handleAddTask = () => {
    if (!newTask.title || !newTask.dueDate) {
      Alert.alert(
        language === 'en' ? 'Missing Information' : 'Informations Manquantes',
        language === 'en' 
          ? 'Please fill in title and due date.' 
          : 'Veuillez remplir le titre et la date d\'échéance.'
      );
      return;
    }

    onAddTask({
      ...newTask,
      completed: false,
    });

    setNewTask({
      title: '',
      description: '',
      category: 'venue',
      priority: 'medium',
      dueDate: '',
      estimatedCost: 0,
    });
    setShowAddModal(false);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setNewTask({
      title: task.title,
      description: task.description,
      category: task.category,
      priority: task.priority,
      dueDate: task.dueDate,
      estimatedCost: task.estimatedCost || 0,
    });
    setShowAddModal(true);
  };

  const handleUpdateTask = () => {
    if (!editingTask) return;

    onUpdateTask({
      ...editingTask,
      ...newTask,
    });

    setEditingTask(null);
    setNewTask({
      title: '',
      description: '',
      category: 'venue',
      priority: 'medium',
      dueDate: '',
      estimatedCost: 0,
    });
    setShowAddModal(false);
  };

  const handleDeleteTask = () => {
    if (!editingTask) return;

    Alert.alert(
      language === 'en' ? 'Delete Task' : 'Supprimer la Tâche',
      language === 'en' 
        ? 'Are you sure you want to delete this task?' 
        : 'Êtes-vous sûr de vouloir supprimer cette tâche?',
      [
        { text: language === 'en' ? 'Cancel' : 'Annuler', style: 'cancel' },
        { 
          text: language === 'en' ? 'Delete' : 'Supprimer', 
          style: 'destructive',
          onPress: () => {
            onDeleteTask(editingTask.id);
            setEditingTask(null);
            setShowAddModal(false);
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{t('todo')}</Text>
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            {progressPercentage}% Complete ({completedTasks}/{totalTasks})
          </Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${progressPercentage}%` }]} />
          </View>
        </View>
      </View>

      {/* Category Filter */}
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categories}
        keyExtractor={(item) => item}
        contentContainerStyle={styles.categoryList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryButton,
              selectedCategory === item && styles.selectedCategory
            ]}
            onPress={() => setSelectedCategory(item)}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === item && styles.selectedCategoryText
            ]}>
              {item === 'all' ? 'All' : t(item as any)}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Tasks List */}
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskItem
            task={item}
            onToggleComplete={handleToggleComplete}
            onEdit={handleEditTask}
            language={language}
            isPremiumUser={isPremiumUser}
          />
        )}
        contentContainerStyle={styles.tasksList}
        showsVerticalScrollIndicator={false}
      />

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowAddModal(true)}
      >
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Add/Edit Task Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => {
              setShowAddModal(false);
              setEditingTask(null);
            }}>
              <Text style={styles.cancelButton}>{t('cancel')}</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              {editingTask ? t('edit') : 'Add'} Task
            </Text>
            <TouchableOpacity onPress={editingTask ? handleUpdateTask : handleAddTask}>
              <Text style={styles.saveButton}>{t('save')}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Title *</Text>
              <TextInput
                style={styles.input}
                value={newTask.title}
                onChangeText={(text) => setNewTask({ ...newTask, title: text })}
                placeholder="Enter task title"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={newTask.description}
                onChangeText={(text) => setNewTask({ ...newTask, description: text })}
                placeholder="Enter task description"
                multiline
                numberOfLines={3}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Category</Text>
              <FlatList
                horizontal
                showsHorizontalScrollIndicator={false}
                data={categories.filter(cat => cat !== 'all')}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.optionButton,
                      newTask.category === item && styles.selectedOption
                    ]}
                    onPress={() => setNewTask({ ...newTask, category: item as TaskCategory })}
                  >
                    <Text style={[
                      styles.optionText,
                      newTask.category === item && styles.selectedOptionText
                    ]}>
                      {t(item as any)}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Priority</Text>
              <View style={styles.priorityContainer}>
                {['high', 'medium', 'low'].map((priority) => (
                  <TouchableOpacity
                    key={priority}
                    style={[
                      styles.priorityButton,
                      newTask.priority === priority && styles.selectedPriority,
                      { backgroundColor: priority === 'high' ? '#FF6B6B' : 
                                        priority === 'medium' ? '#4ECDC4' : '#45B7D1' }
                    ]}
                    onPress={() => setNewTask({ ...newTask, priority: priority as any })}
                  >
                    <Text style={styles.priorityText}>{priority.toUpperCase()}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Due Date *</Text>
              <TextInput
                style={styles.input}
                value={newTask.dueDate}
                onChangeText={(text) => setNewTask({ ...newTask, dueDate: text })}
                placeholder="YYYY-MM-DD"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Estimated Cost (FCFA)</Text>
              <TextInput
                style={styles.input}
                value={newTask.estimatedCost.toString()}
                onChangeText={(text) => setNewTask({ ...newTask, estimatedCost: parseInt(text) || 0 })}
                placeholder="0"
                keyboardType="numeric"
              />
            </View>

            {editingTask && (
              <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteTask}>
                <Text style={styles.deleteButtonText}>{t('delete')} Task</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
  },
  progressContainer: {
    marginBottom: 8,
  },
  progressText: {
    fontSize: 14,
    color: '#7F8C8D',
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4ECDC4',
    borderRadius: 3,
  },
  categoryList: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  categoryButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedCategory: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
  },
  categoryText: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  selectedCategoryText: {
    color: '#fff',
  },
  tasksList: {
    paddingBottom: 100,
  },
  addButton: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#4ECDC4',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  cancelButton: {
    fontSize: 16,
    color: '#95A5A6',
  },
  saveButton: {
    fontSize: 16,
    color: '#4ECDC4',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: '#fff',
    color: '#2C3E50',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  optionButton: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  selectedOption: {
    backgroundColor: '#4ECDC4',
    borderColor: '#4ECDC4',
  },
  optionText: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  selectedOptionText: {
    color: '#fff',
  },
  priorityContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
    opacity: 0.7,
  },
  selectedPriority: {
    opacity: 1,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#fff',
  },
  deleteButton: {
    backgroundColor: '#FF6B6B',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff',
  },
});