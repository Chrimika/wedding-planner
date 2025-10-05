import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

// Screens
import BudgetScreen from './screens/BudgetScreen';
import DashboardScreen from './screens/DashboardScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import PremiumScreen from './screens/PremiumScreen';
import RemindersScreen from './screens/RemindersScreen';
import TodoScreen from './screens/TodoScreen';

// Types and Data
import { defaultBudgetItems } from './data/budgetItems';
import { defaultTasks } from './data/weddingTasks';
import { BudgetItem, Reminder, Task, WeddingDetails } from './types';

// Hooks
import { useAsyncStorage } from './hooks/useAsyncStorage';
import { useLanguage } from './hooks/useLanguage';
import { generateId } from './utils/dateUtils';

const Tab = createBottomTabNavigator();

export default function App() {
  const { t } = useLanguage();
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  
  // AsyncStorage hooks
  const { storedValue: weddingDetails, setValue: setWeddingDetails, loading: detailsLoading } = 
    useAsyncStorage<WeddingDetails | null>('weddingDetails', null);
  
  const { storedValue: tasks, setValue: setTasks, loading: tasksLoading } = 
    useAsyncStorage<Task[]>('tasks', []);
  
  const { storedValue: budgetItems, setValue: setBudgetItems, loading: budgetLoading } = 
    useAsyncStorage<BudgetItem[]>('budgetItems', []);
  
  const { storedValue: reminders, setValue: setReminders, loading: remindersLoading } = 
    useAsyncStorage<Reminder[]>('reminders', []);
  
  const { storedValue: isPremiumUser, setValue: setIsPremiumUser, loading: premiumLoading } = 
    useAsyncStorage<boolean>('isPremiumUser', false);

  const loading = detailsLoading || tasksLoading || budgetLoading || remindersLoading || premiumLoading;

  useEffect(() => {
    if (!loading) {
      setIsOnboarded(!!weddingDetails);
    }
  }, [weddingDetails, loading]);

  // Initialize default data when user completes onboarding
  const handleOnboardingComplete = async (details: WeddingDetails) => {
    await setWeddingDetails(details);
    
    // Initialize tasks with IDs
    const initialTasks = defaultTasks.map(task => ({
      ...task,
      id: generateId(),
      completed: false,
    }));
    await setTasks(initialTasks);
    
    // Initialize budget items with IDs
    const initialBudgetItems = defaultBudgetItems.map(item => ({
      ...item,
      id: generateId(),
      paid: false,
    }));
    await setBudgetItems(initialBudgetItems);
    
    setIsOnboarded(true);
  };

  // Task management functions
  const handleUpdateTask = async (updatedTask: Task) => {
    const updatedTasks = tasks.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    );
    await setTasks(updatedTasks);
  };

  const handleAddTask = async (newTask: Omit<Task, 'id'>) => {
    const taskWithId = { ...newTask, id: generateId() };
    await setTasks([...tasks, taskWithId]);
  };

  const handleDeleteTask = async (taskId: string) => {
    const filteredTasks = tasks.filter(task => task.id !== taskId);
    await setTasks(filteredTasks);
  };

  // Budget management functions
  const handleUpdateBudgetItem = async (updatedItem: BudgetItem) => {
    const updatedItems = budgetItems.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    );
    await setBudgetItems(updatedItems);
  };

  const handleAddBudgetItem = async (newItem: Omit<BudgetItem, 'id'>) => {
    const itemWithId = { ...newItem, id: generateId() };
    await setBudgetItems([...budgetItems, itemWithId]);
  };

  const handleDeleteBudgetItem = async (itemId: string) => {
    const filteredItems = budgetItems.filter(item => item.id !== itemId);
    await setBudgetItems(filteredItems);
  };

  // Reminder management
  const handleUpdateReminder = async (updatedReminder: Reminder) => {
    const updatedReminders = reminders.map(reminder => 
      reminder.id === updatedReminder.id ? updatedReminder : reminder
    );
    await setReminders(updatedReminders);
  };

  // Premium upgrade
  const handleUpgradeToPremium = async () => {
    await setIsPremiumUser(true);
  };

  // Refresh function
  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate refresh delay
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  if (loading) {
    return <View style={styles.loading} />;
  }

  if (!isOnboarded || !weddingDetails) {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor="#667eea" />
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#F8F9FA" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            tabBarIcon: ({ focused, color, size }) => {
              let iconName: keyof typeof Ionicons.glyphMap;
              if (route.name === 'Dashboard') {
                iconName = focused ? 'home' : 'home-outline';
              } else if (route.name === 'Todo') {
                iconName = focused ? 'checkmark-circle' : 'checkmark-circle-outline';
              } else if (route.name === 'Budget') {
                iconName = focused ? 'wallet' : 'wallet-outline';
              } else if (route.name === 'Reminders') {
                iconName = focused ? 'notifications' : 'notifications-outline';
              } else if (route.name === 'Premium') {
                iconName = focused ? 'star' : 'star-outline';
              } else {
                iconName = 'close';
              }
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#4ECDC4',
            tabBarInactiveTintColor: '#95A5A6',
            tabBarStyle: {
              backgroundColor: '#fff',
              borderTopWidth: 1,
              borderTopColor: '#E0E0E0',
              paddingBottom: 8,
              paddingTop: 8,
              height: 60,
            },
            tabBarLabelStyle: {
              fontSize: 12,
              fontWeight: '600',
            },
            headerShown: false, // Désactive le header partout
          })}
        >
          <Tab.Screen 
            name="Dashboard" 
            options={{ tabBarLabel: t('dashboard') }}
          >
            {() => (
              <DashboardScreen
                weddingDetails={weddingDetails}
                tasks={tasks}
                budgetItems={budgetItems}
                onRefresh={handleRefresh}
                refreshing={refreshing}
                onNavigateToTasks={() => {}}
                onNavigateToBudget={() => {}}
              />
            )}
          </Tab.Screen>
          
          <Tab.Screen 
            name="Todo" 
            options={{ tabBarLabel: t('todo') }}
          >
            {() => (
              <TodoScreen
                tasks={tasks}
                onUpdateTask={handleUpdateTask}
                onAddTask={handleAddTask}
                onDeleteTask={handleDeleteTask}
                isPremiumUser={isPremiumUser}
              />
            )}
          </Tab.Screen>
          
          <Tab.Screen 
            name="Budget" 
            options={{ tabBarLabel: t('budget') }}
          >
            {() => (
              <BudgetScreen
                budgetItems={budgetItems}
                totalBudget={weddingDetails.budget}
                onUpdateBudgetItem={handleUpdateBudgetItem}
                onAddBudgetItem={handleAddBudgetItem}
                onDeleteBudgetItem={handleDeleteBudgetItem}
              />
            )}
          </Tab.Screen>
          
          <Tab.Screen 
            name="Reminders" 
            options={{ tabBarLabel: t('reminders') }}
          >
            {() => (
              <RemindersScreen
                tasks={tasks}
                reminders={reminders}
                onUpdateReminder={handleUpdateReminder}
              />
            )}
          </Tab.Screen>
          
          <Tab.Screen 
            name="Premium" 
            options={{ tabBarLabel: t('premium') }}
          >
            {() => (
              <PremiumScreen
                isPremiumUser={isPremiumUser}
                onUpgradeToPremium={handleUpgradeToPremium}
              />
            )}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
});