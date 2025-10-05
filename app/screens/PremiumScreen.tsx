import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useLanguage } from '../hooks/useLanguage';

interface PremiumScreenProps {
  isPremiumUser: boolean;
  onUpgradeToPremium: () => void;
}

export default function PremiumScreen({ isPremiumUser, onUpgradeToPremium }: PremiumScreenProps) {
  const { t } = useLanguage();

  const premiumFeatures = [
    {
      icon: 'calendar',
      title: 'Advanced Timeline Planning',
      description: 'Get detailed month-by-month planning with automated reminders',
      color: '#4ECDC4',
    },
    {
      icon: 'analytics',
      title: 'Budget Analytics',
      description: 'Detailed spending analysis and cost optimization suggestions',
      color: '#45B7D1',
    },
    {
      icon: 'people',
      title: 'Guest Management',
      description: 'RSVP tracking, seating arrangements, and dietary preferences',
      color: '#FF6B6B',
    },
    {
      icon: 'camera',
      title: 'Vendor Directory',
      description: 'Access to verified vendors with reviews and direct booking',
      color: '#FFA726',
    },
    {
      icon: 'document-text',
      title: 'Contract Templates',
      description: 'Legal contract templates for all your wedding vendors',
      color: '#AB47BC',
    },
    {
      icon: 'airplane',
      title: 'Honeymoon Planning',
      description: 'Complete honeymoon planning with travel recommendations',
      color: '#26A69A',
    },
    {
      icon: 'chatbubbles',
      title: 'Wedding Website',
      description: 'Beautiful wedding website with RSVP and gift registry',
      color: '#66BB6A',
    },
    {
      icon: 'cloud-download',
      title: 'Cloud Backup',
      description: 'Automatic backup of all your wedding planning data',
      color: '#42A5F5',
    },
  ];

  const handleUpgrade = () => {
    Alert.alert(
      'Upgrade to Premium',
      'This would normally redirect to payment processing. For demo purposes, you\'ll be upgraded immediately.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Upgrade', onPress: onUpgradeToPremium }
      ]
    );
  };

  if (isPremiumUser) {
    return (
      <View style={styles.container}>
        <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
          <View style={styles.headerContent}>
            <Ionicons name="star" size={48} color="#FFD700" />
            <Text style={styles.premiumTitle}>Premium Member</Text>
            <Text style={styles.premiumSubtitle}>
              You have access to all premium features!
            </Text>
          </View>
        </LinearGradient>

        <ScrollView style={styles.content}>
          <Text style={styles.sectionTitle}>Your Premium Features</Text>
          {premiumFeatures.map((feature, index) => (
            <View key={index} style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: feature.color }]}>
                <Ionicons name={feature.icon as any} size={24} color="#fff" />
              </View>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>{feature.title}</Text>
                <Text style={styles.featureDescription}>{feature.description}</Text>
              </View>
              <Ionicons name="checkmark-circle" size={24} color="#27AE60" />
            </View>
          ))}

          <View style={styles.supportCard}>
            <Text style={styles.supportTitle}>Premium Support</Text>
            <Text style={styles.supportDescription}>
              Need help? Our premium support team is here to assist you with your wedding planning.
            </Text>
            <TouchableOpacity style={styles.supportButton}>
              <Text style={styles.supportButtonText}>Contact Support</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#667eea', '#764ba2']} style={styles.header}>
        <View style={styles.headerContent}>
          <Ionicons name="star-outline" size={48} color="#fff" />
          <Text style={styles.title}>{t('upgradeToPremium')}</Text>
          <Text style={styles.subtitle}>
            {t('unlockAll')}
          </Text>
        </View>
      </LinearGradient>

      <ScrollView style={styles.content}>
        <View style={styles.pricingCard}>
          <Text style={styles.pricingTitle}>Premium Plan</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>15,000</Text>
            <Text style={styles.currency}>FCFA/month</Text>
          </View>
          <Text style={styles.pricingSubtitle}>
            Everything you need for the perfect wedding
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Premium Features</Text>
        {premiumFeatures.map((feature, index) => (
          <View key={index} style={styles.featureCard}>
            <View style={[styles.featureIcon, { backgroundColor: feature.color }]}>
              <Ionicons name={feature.icon as any} size={24} color="#fff" />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
            </View>
            <Ionicons name="lock-closed" size={20} color="#95A5A6" />
          </View>
        ))}

        <View style={styles.testimonialCard}>
          <Text style={styles.testimonialText}>
            "Perfect Day Premium made our wedding planning so much easier! The vendor directory and timeline features were invaluable."
          </Text>
          <Text style={styles.testimonialAuthor}>- Sarah & John, Douala</Text>
        </View>

        <TouchableOpacity style={styles.upgradeButton} onPress={handleUpgrade}>
          <LinearGradient colors={['#4ECDC4', '#44A08D']} style={styles.upgradeGradient}>
            <Text style={styles.upgradeText}>Upgrade to Premium</Text>
            <Ionicons name="arrow-forward" size={20} color="#fff" />
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.guaranteeCard}>
          <Ionicons name="shield-checkmark" size={32} color="#27AE60" />
          <Text style={styles.guaranteeTitle}>30-Day Money Back Guarantee</Text>
          <Text style={styles.guaranteeDescription}>
            Not satisfied? Get a full refund within 30 days, no questions asked.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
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
  premiumTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 16,
  },
  premiumSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  pricingCard: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  pricingTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 8,
  },
  price: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4ECDC4',
  },
  currency: {
    fontSize: 16,
    color: '#7F8C8D',
    marginLeft: 4,
  },
  pricingSubtitle: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 16,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2C3E50',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
  },
  testimonialCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginVertical: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#4ECDC4',
  },
  testimonialText: {
    fontSize: 16,
    color: '#2C3E50',
    fontStyle: 'italic',
    lineHeight: 24,
    marginBottom: 12,
  },
  testimonialAuthor: {
    fontSize: 14,
    color: '#7F8C8D',
    fontWeight: '600',
  },
  upgradeButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginVertical: 20,
  },
  upgradeGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
  },
  upgradeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginRight: 8,
  },
  guaranteeCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  guaranteeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginTop: 8,
    marginBottom: 8,
  },
  guaranteeDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
    lineHeight: 20,
  },
  supportCard: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    marginTop: 20,
  },
  supportTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2C3E50',
    marginBottom: 8,
  },
  supportDescription: {
    fontSize: 14,
    color: '#7F8C8D',
    lineHeight: 20,
    marginBottom: 16,
  },
  supportButton: {
    backgroundColor: '#4ECDC4',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  supportButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});