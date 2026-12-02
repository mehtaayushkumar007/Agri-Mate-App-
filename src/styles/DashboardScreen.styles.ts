import { StyleSheet } from 'react-native';

const DashboardScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F8F3',
  },

  scrollContent: {
    paddingBottom: 30,
  },

  header: {
    backgroundColor: '#245C36',
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 28,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  greeting: {
    color: '#D9EAD9',
    fontSize: 14,
    marginBottom: 5,
  },

  farmerName: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    color: '#D9EAD9',
    fontSize: 13,
    marginTop: 8,
  },

  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  weatherCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginTop: -2,
    marginBottom: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 3,
  },

  weatherTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#344B38',
  },

  temperature: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#245C36',
    marginTop: 5,
  },

  weatherDescription: {
    fontSize: 13,
    color: '#89958B',
    marginTop: 3,
  },

  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#245C36',
  },

  seeAllText: {
    color: '#438653',
    fontSize: 13,
    fontWeight: '600',
  },

  featureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  featureCard: {
    width: '48%',
    minHeight: 145,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E8EFE5',
    elevation: 2,
  },

  featureIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#EAF5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  featureTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#344B38',
    marginBottom: 5,
  },

  featureDescription: {
    fontSize: 12,
    color: '#89958B',
    lineHeight: 18,
  },

  aiAssistantCard: {
    backgroundColor: '#E7F3E5',
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 25,
  },

  aiAssistantTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#245C36',
    marginBottom: 8,
  },

  aiAssistantDescription: {
    fontSize: 13,
    color: '#647568',
    lineHeight: 20,
    marginBottom: 15,
  },

  aiButton: {
    height: 45,
    backgroundColor: '#245C36',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },

  aiButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  activityCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8EFE5',
  },

  activityIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EAF5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344B38',
  },

  activitySubtitle: {
    fontSize: 12,
    color: '#89958B',
    marginTop: 4,
  },

  bottomNavigation: {
    height: 68,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E8EFE5',
  },

  navigationItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },

  navigationLabel: {
    fontSize: 11,
    color: '#89958B',
    marginTop: 5,
  },

  activeNavigationLabel: {
    color: '#245C36',
    fontWeight: 'bold',
  },
});

export default DashboardScreenStyles;