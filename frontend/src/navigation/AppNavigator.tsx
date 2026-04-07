import React from 'react'
import { Text } from 'react-native'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { COLORS } from '../constants'
import { Movie } from '../types'
import { DiscoverScreen } from '../screens/DiscoverScreen'
import { CategoryScreen } from '../screens/CategoryScreen'
import { ComparisonScreen } from '../screens/ComparisonScreen'
import { RankingScreen } from '../screens/RankingScreen'

export type RootStackParams = {
  Tabs: undefined
  Category: { movie: Movie }
  Comparison: {
    movie: Movie       // new movie being inserted
    challenger: Movie  // current ranked movie to compare against
    step: number
    total: number
  }
}

export type TabParams = {
  Discover: undefined
  MyList: undefined
}

const Stack = createNativeStackNavigator<RootStackParams>()
const Tab = createBottomTabNavigator<TabParams>()

const Tabs = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: { backgroundColor: COLORS.surface, borderTopColor: COLORS.border },
      tabBarActiveTintColor: COLORS.secondary,
      tabBarInactiveTintColor: COLORS.textSecondary,
    }}
  >
    <Tab.Screen
      name="Discover"
      component={DiscoverScreen}
      options={{
        tabBarLabel: 'Discover',
        tabBarIcon: ({ color }) => <Text style={{ fontSize: 18, color }}>◈</Text>,
      }}
    />
    <Tab.Screen
      name="MyList"
      component={RankingScreen}
      options={{
        tabBarLabel: 'My List',
        tabBarIcon: ({ color }) => <Text style={{ fontSize: 18, color }}>≡</Text>,
      }}
    />
  </Tab.Navigator>
)

export const AppNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="Category"
        component={CategoryScreen}
        options={{ presentation: 'modal', headerShown: false }}
      />
      <Stack.Screen
        name="Comparison"
        component={ComparisonScreen}
        options={{ presentation: 'modal', headerShown: false }}
      />
    </Stack.Navigator>
  </NavigationContainer>
)
