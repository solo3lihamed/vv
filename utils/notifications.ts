// utils/notifications.ts
import * as Notifications from 'expo-notifications';
import { getRandomQuote } from './quotes';

// Request notification permissions
export const requestNotificationPermission = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
};

// Schedule a daily notification
export const scheduleDailyNotification = async () => {
  // Check if notification permission is granted
  const permission = await requestNotificationPermission();
  if (!permission) {
    console.log('Notification permission not granted');
    return;
  }

  // Cancel any existing daily notifications
  await Notifications.cancelScheduledNotificationAsync('daily-quote-notification');

  // Schedule a new notification for tomorrow at 8:00 AM
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(8, 0, 0, 0); // 8:00 AM

  const quote = getRandomQuote();

  await Notifications.scheduleNotificationAsync({
    identifier: 'daily-quote-notification',
    content: {
      title: "Daily Gym Motivation",
      body: `"${quote.quote}" - ${quote.author}`,
      data: { quoteId: quote.id },
      priority: Notifications.AndroidNotificationPriority.HIGH,
    },
    trigger: {
      date: tomorrow,
      repeats: true, // This makes it repeat daily
    },
  });
};

// Cancel daily notification
export const cancelDailyNotification = async () => {
  await Notifications.cancelScheduledNotificationAsync('daily-quote-notification');
};

// Get all scheduled notifications
export const getScheduledNotifications = async () => {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  return scheduled;
};