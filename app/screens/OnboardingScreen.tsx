import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { WeddingDetails } from '../types';
import { useLanguage } from '../hooks/useLanguage';

interface OnboardingScreenProps {
  onComplete: (details: WeddingDetails) => void;
}

export default function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const { t, language, changeLanguage } = useLanguage();
  const [details, setDetails] = useState<WeddingDetails>({
    coupleNames: '',
    weddingDate: '',
    guestCount: 0,
    budget: 0,
    venue: '',
    style: 'modern',
    religion: '',
  });

  const handleSubmit = () => {
    if (!details.coupleNames || !details.weddingDate || !details.budget) {
      Alert.alert(
        language === 'en' ? 'Missing Information' : 'Informations Manquantes',
        language === 'en' 
          ? 'Please fill in all required fields.' 
          : 'Veuillez remplir tous les champs requis.'
      );
      return;
    }

    onComplete(details);
  };

  const venueOptions = [
    { key: 'hotel', label: language === 'en' ? 'Hotel' : 'Hôtel' },
    { key: 'church', label: language === 'en' ? 'Church' : 'Église' },
    { key: 'outdoor', label: language === 'en' ? 'Outdoor' : 'Extérieur' },
    { key: 'home', label: language === 'en' ? 'Home' : 'Maison' },
    { key: 'hall', label: language === 'en' ? 'Event Hall' : 'Salle de Fête' },
  ];

  const styleOptions = [
    { key: 'traditional', label: language === 'en' ? 'Traditional' : 'Traditionnel' },
    { key: 'modern', label: language === 'en' ? 'Modern' : 'Moderne' },
    { key: 'mixed', label: language === 'en' ? 'Mixed' : 'Mixte' },
  ];

  return (
    <LinearGradient colors={['#667eea', '#764ba2']} style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity 
              style={styles.languageButton}
              onPress={() => changeLanguage(language === 'en' ? 'fr' : 'en')}
            >
              <Text style={styles.languageText}>
                {language === 'en' ? 'FR' : 'EN'}
              </Text>
            </TouchableOpacity>
            
            <View style={styles.titleContainer}>
              <Ionicons name="heart" size={40} color="#fff" />
              <Text style={styles.title}>{t('welcome')}</Text>
              <Text style={styles.subtitle}>{t('subtitle')}</Text>
            </View>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('coupleNames')} *</Text>
              <TextInput
                style={styles.input}
                value={details.coupleNames}
                onChangeText={(text) => setDetails({ ...details, coupleNames: text })}
                placeholder="John & Jane Doe"
                placeholderTextColor="#95A5A6"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('weddingDate')} *</Text>
              <TextInput
                style={styles.input}
                value={details.weddingDate}
                onChangeText={(text) => setDetails({ ...details, weddingDate: text })}
                placeholder="2025-03-15"
                placeholderTextColor="#95A5A6"
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={styles.label}>{t('guestCount')}</Text>
                <TextInput
                  style={styles.input}
                  value={details.guestCount.toString()}
                  onChangeText={(text) => setDetails({ ...details, guestCount: parseInt(text) || 0 })}
                  placeholder="150"
                  keyboardType="numeric"
                  placeholderTextColor="#95A5A6"
                />
              </View>

              <View style={[styles.inputGroup, styles.halfWidth]}>
                <Text style={styles.label}>{t('totalBudget')} *</Text>
                <TextInput
                  style={styles.input}
                  value={details.budget.toString()}
                  onChangeText={(text) => setDetails({ ...details, budget: parseInt(text) || 0 })}
                  placeholder="5000000"
                  keyboardType="numeric"
                  placeholderTextColor="#95A5A6"
                />
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('venue')}</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
                {venueOptions.map((option) => (
                  <TouchableOpacity
                    key={option.key}
                    style={[
                      styles.optionButton,
                      details.venue === option.key && styles.selectedOption
                    ]}
                    onPress={() => setDetails({ ...details, venue: option.key })}
                  >
                    <Text style={[
                      styles.optionText,
                      details.venue === option.key && styles.selectedOptionText
                    ]}>
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('style')}</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.optionsScroll}>
                {styleOptions.map((option) => (
                  <TouchableOpacity
                    key={option.key}
                    style={[
                      styles.optionButton,
                      details.style === option.key && styles.selectedOption
                    ]}
                    onPress={() => setDetails({ ...details, style: option.key as any })}
                  >
                    <Text style={[
                      styles.optionText,
                      details.style === option.key && styles.selectedOptionText
                    ]}>
                      {option.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>{t('religion')}</Text>
              <TextInput
                style={styles.input}
                value={details.religion}
                onChangeText={(text) => setDetails({ ...details, religion: text })}
                placeholder="Catholic, Protestant, Muslim, etc."
                placeholderTextColor="#95A5A6"
              />
            </View>

            <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
              <LinearGradient colors={['#4ECDC4', '#44A08D']} style={styles.submitGradient}>
                <Text style={styles.submitText}>{t('getStarted')}</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 40,
    position: 'relative',
  },
  languageButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  languageText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
  titleContainer: {
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
    textAlign: 'center',
  },
  form: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 20,
    padding: 24,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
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
    backgroundColor: '#F8F9FA',
    color: '#2C3E50',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfWidth: {
    width: '48%',
  },
  optionsScroll: {
    marginTop: 8,
  },
  optionButton: {
    backgroundColor: '#F8F9FA',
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
  submitButton: {
    marginTop: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  submitGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  submitText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 8,
  },
});