import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { usePermissions } from '../hooks/usePermissions';
import { MediaProvider } from '../context/MediaContext';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { OverviewScreen } from '../screens/OverviewScreen';
import { CleanerScreen } from '../screens/CleanerScreen';
import type { RootStackParamList } from '../types/navigation';

const Stack = createNativeStackNavigator<RootStackParamList>();

function ConditionalMediaProvider({ children }: { children: React.ReactNode }) {
  const { status } = usePermissions();
  if (status !== 'granted') return <>{children}</>;
  return <MediaProvider>{children}</MediaProvider>;
}

export function AppNavigator() {
  const { status } = usePermissions();

  return (
    <ConditionalMediaProvider>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {status !== 'granted' ? (
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : (
          <>
            <Stack.Screen name="Overview" component={OverviewScreen} />
            <Stack.Screen name="Cleaner" component={CleanerScreen} />
          </>
        )}
      </Stack.Navigator>
    </ConditionalMediaProvider>
  );
}
