import React from 'react';
import PlaceholderPage from '../components/PlaceholderPage';

interface SettingsPageProps {
  navigation: any;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ navigation }) => {
  return (
    <PlaceholderPage
      pageTitle="Settings"
      pageName="settings"
      description="Counter settings like step size, reset options, and themes"
      suggestedPrompt="Add settings for counter step size, auto-save, and appearance options"
    />
  );
};

export default SettingsPage;
