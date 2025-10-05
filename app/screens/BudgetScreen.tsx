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
import { BudgetItem } from '../types';
import { useLanguage } from '../hooks/useLanguage';
import BudgetItemComponent from '../components/BudgetItem';
import { formatCurrency, generateId } from '../utils/dateUtils';

interface BudgetScreenProps {
  budgetItems: BudgetItem[];
  totalBudget: number;
  onUpdateBudgetItem: (item: BudgetItem) => void;
  onAddBudgetItem: (item: Omit<BudgetItem, 'id'>) => void;
  onDeleteBudgetItem: (itemId: string) => void;
}

export default function BudgetScreen({ 
  budgetItems, 
  totalBudget,
  onUpdateBudgetItem, 
  onAddBudgetItem, 
  onDeleteBudgetItem 
}: BudgetScreenProps) {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingItem, setEditingItem] = useState<BudgetItem | null>(null);
  const [newItem, setNewItem] = useState({
    category: 'venue',
    item: '',
    estimatedCost: 0,
    actualCost: 0,
    vendor: '',
    notes: '',
  });

  const categories = ['all', 'venue', 'catering', 'decoration', 'photography', 
                     'music', 'attire', 'invitations', 'transportation', 'legal', 'honeymoon'];

  const filteredItems = selectedCategory === 'all' 
    ? budgetItems 
    : budgetItems.filter(item => item.category === selectedCategory);

  const totalEstimated = budgetItems.reduce((sum, item) => sum + item.estimatedCost, 0);
  const totalSpent = budgetItems
    .filter(item => item.paid)
    .reduce((sum, item) => sum + (item.actualCost || item.estimatedCost), 0);
  const remaining = totalBudget - totalSpent;

  const categoryTotals = budgetItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = { estimated: 0, spent: 0 };
    }
    acc[item.category].estimated += item.estimatedCost;
    if (item.paid) {
      acc[item.category].spent += (item.actualCost || item.estimatedCost);
    }
    return acc;
  }, {} as Record<string, { estimated: number; spent: number }>);

  const handleTogglePaid = (itemId: string) => {
    const item = budgetItems.find(i => i.id === itemId);
    if (item) {
      onUpdateBudgetItem({ ...item, paid: !item.paid });
    }
  };

  const handleAddItem = () => {
    if (!newItem.item || !newItem.estimatedCost) {
      Alert.alert(
        language === 'en' ? 'Missing Information' : 'Informations Manquantes',
        language === 'en' 
          ? 'Please fill in item name and estimated cost.' 
          : 'Veuillez remplir le nom de l\'article et le coût estimé.'
      );
      return;
    }

    onAddBudgetItem({
      ...newItem,
      paid: false,
      actualCost: newItem.actualCost || undefined,
    });

    setNewItem({
      category: 'venue',
      item: '',
      estimatedCost: 0,
      actualCost: 0,
      vendor: '',
      notes: '',
    });
    setShowAddModal(false);
  };

  const handleEditItem = (item: BudgetItem) => {
    setEditingItem(item);
    setNewItem({
      category: item.category,
      item: item.item,
      estimatedCost: item.estimatedCost,
      actualCost: item.actualCost || 0,
      vendor: item.vendor || '',
      notes: item.notes || '',
    });
    setShowAddModal(true);
  };

  const handleUpdateItem = () => {
    if (!editingItem) return;

    onUpdateBudgetItem({
      ...editingItem,
      ...newItem,
      actualCost: newItem.actualCost || undefined,
    });

    setEditingItem(null);
    setNewItem({
      category: 'venue',
      item: '',
      estimatedCost: 0,
      actualCost: 0,
      vendor: '',
      notes: '',
    });
    setShowAddModal(false);
  };

  const handleDeleteItem = () => {
    if (!editingItem) return;

    Alert.alert(
      language === 'en' ? 'Delete Item' : 'Supprimer l\'Article',
      language === 'en' 
        ? 'Are you sure you want to delete this budget item?' 
        : 'Êtes-vous sûr de vouloir supprimer cet article du budget?',
      [
        { text: language === 'en' ? 'Cancel' : 'Annuler', style: 'cancel' },
        { 
          text: language === 'en' ? 'Delete' : 'Supprimer', 
          style: 'destructive',
          onPress: () => {
            onDeleteBudgetItem(editingItem.id);
            setEditingItem(null);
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
        <Text style={styles.title}>{t('budget')}</Text>
        
        <View style={styles.budgetOverview}>
          <View style={styles.budgetCard}>
            <Text style={styles.budgetLabel}>Total Budget</Text>
            <Text style={styles.budgetAmount}>{formatCurrency(totalBudget)}</Text>
          </View>
          
          <View style={styles.budgetCard}>
            <Text style={styles.budgetLabel}>Spent</Text>
            <Text style={[styles.budgetAmount, styles.spentAmount]}>
              {formatCurrency(totalSpent)}
            </Text>
          </View>
          
          <View style={styles.budgetCard}>
            <Text style={styles.budgetLabel}>Remaining</Text>
            <Text style={[
              styles.budgetAmount, 
              remaining < 0 ? styles.overBudget : styles.remainingAmount
            ]}>
              {formatCurrency(remaining)}
            </Text>
          </View>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View style={[
              styles.progressFill, 
              { width: `${Math.min((totalSpent / totalBudget) * 100, 100)}%` }
            ]} />
          </View>
          <Text style={styles.progressText}>
            {Math.round((totalSpent / totalBudget) * 100)}% of budget used
          </Text>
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
            {item !== 'all' && categoryTotals[item] && (
              <Text style={[
                styles.categoryAmount,
                selectedCategory === item && styles.selectedCategoryText
              ]}>
                {formatCurrency(categoryTotals[item].spent)}
              </Text>
            )}
          </TouchableOpacity>
        )}
      />

      {/* Budget Items List */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BudgetItemComponent
            item={item}
            onTogglePaid={handleTogglePaid}
            onEdit={handleEditItem}
          />
        )}
        contentContainerStyle={styles.itemsList}
        showsVerticalScrollIndicator={false}
      />

      {/* Add Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => setShowAddModal(true)}
      >
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity>

      {/* Add/Edit Item Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => {
              setShowAddModal(false);
              setEditingItem(null);
            }}>
              <Text style={styles.cancelButton}>{t('cancel')}</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>
              {editingItem ? t('edit') : 'Add'} Budget Item
            </Text>
            <TouchableOpacity onPress={editingItem ? handleUpdateItem : handleAddItem}>
              <Text style={styles.saveButton}>{t('save')}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Item Name *</Text>
              <TextInput
                style={styles.input}
                value={newItem.item}
                onChangeText={(text) => setNewItem({ ...newItem, item: text })}
                placeholder="Enter item name"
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
                      newItem.category === item && styles.selectedOption
                    ]}
                    onPress={() => setNewItem({ ...newItem, category: item })}
                  >
                    <Text style={[
                      styles.optionText,
                      newItem.category === item && styles.selectedOptionText
                    ]}>
                      {t(item as any)}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Estimated Cost (FCFA) *</Text>
              <TextInput
                style={styles.input}
                value={newItem.estimatedCost.toString()}
                onChangeText={(text) => setNewItem({ ...newItem, estimatedCost: parseInt(text) || 0 })}
                placeholder="0"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Actual Cost (FCFA)</Text>
              <TextInput
                style={styles.input}
                value={newItem.actualCost.toString()}
                onChangeText={(text) => setNewItem({ ...newItem, actualCost: parseInt(text) || 0 })}
                placeholder="0"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Vendor</Text>
              <TextInput
                style={styles.input}
                value={newItem.vendor}
                onChangeText={(text) => setNewItem({ ...newItem, vendor: text })}
                placeholder="Vendor name"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Notes</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={newItem.notes}
                onChangeText={(text) => setNewItem({ ...newItem, notes: text })}
                placeholder="Additional notes"
                multiline
                numberOfLines={3}
              />
            </View>

            {editingItem && (
              <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteItem}>
                <Text style={styles.deleteButtonText}>{t('delete')} Item</Text>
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
    marginBottom: 20,
  },
  budgetOverview: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  budgetCard: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  budgetLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginBottom: 4,
  },
  budgetAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
  },
  spentAmount: {
    color: '#FF6B6B',
  },
  remainingAmount: {
    color: '#27AE60',
  },
  overBudget: {
    color: '#E74C3C',
  },
  progressContainer: {
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF6B6B',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#7F8C8D',
    textAlign: 'center',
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
    alignItems: 'center',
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
  categoryAmount: {
    fontSize: 10,
    color: '#95A5A6',
    marginTop: 2,
  },
  selectedCategoryText: {
    color: '#fff',
  },
  itemsList: {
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