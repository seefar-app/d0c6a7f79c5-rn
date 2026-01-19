import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { format, isToday, isYesterday } from 'date-fns';
import { useTheme } from '@/hooks/useTheme';
import { useStore } from '@/store/useStore';
import { Avatar } from '@/components/ui/Avatar';
import { EmptyState } from '@/components/shared/EmptyState';
import { Gradients, Shadows } from '@/constants/Colors';
import { Conversation } from '@/types';

export default function MessagesScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { conversations, user } = useStore();

  const formatTime = (date: Date) => {
    if (isToday(date)) {
      return format(date, 'HH:mm');
    } else if (isYesterday(date)) {
      return 'Yesterday';
    } else {
      return format(date, 'MMM d');
    }
  };

  const getOtherParticipant = (conv: Conversation) => {
    const otherIndex = conv.participants.findIndex(p => p !== user?.id);
    return {
      name: conv.participantNames[otherIndex] || conv.participantNames[1],
      avatar: conv.participantAvatars[otherIndex] || conv.participantAvatars[1],
    };
  };

  const renderConversation = ({
    item,
    index,
  }: {
    item: Conversation;
    index: number;
  }) => {
    const other = getOtherParticipant(item);

    return (
      <Animated.View entering={FadeInDown.delay(index * 50).duration(400)}>
        <Pressable
          style={[
            styles.conversationItem,
            { backgroundColor: theme.card },
            Shadows.sm,
          ]}
        >
          <Avatar source={other.avatar} name={other.name} size="lg" />
          
          <View style={styles.conversationContent}>
            <View style={styles.conversationHeader}>
              <Text
                style={[styles.conversationName, { color: theme.text }]}
                numberOfLines={1}
              >
                {other.name}
              </Text>
              <Text style={[styles.conversationTime, { color: theme.textTertiary }]}>
                {formatTime(item.lastMessageTime)}
              </Text>
            </View>
            
            {item.productTitle && (
              <View style={styles.productPreview}>
                <Image
                  source={{ uri: item.productImage }}
                  style={styles.productThumb}
                  contentFit="cover"
                />
                <Text
                  style={[styles.productTitle, { color: theme.textSecondary }]}
                  numberOfLines={1}
                >
                  {item.productTitle}
                </Text>
              </View>
            )}
            
            <Text
              style={[
                styles.lastMessage,
                {
                  color: item.unreadCount > 0 ? theme.text : theme.textSecondary,
                  fontWeight: item.unreadCount > 0 ? '600' : '400',
                },
              ]}
              numberOfLines={1}
            >
              {item.lastMessage}
            </Text>
          </View>

          {item.unreadCount > 0 && (
            <View style={[styles.unreadBadge, { backgroundColor: theme.tint }]}>
              <Text style={styles.unreadCount}>{item.unreadCount}</Text>
            </View>
          )}
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient colors={Gradients.goldenHour} style={styles.header}>
        <View style={[styles.headerContent, { paddingTop: insets.top + 8 }]}>
          <Text style={styles.headerTitle}>Messages</Text>
          <Pressable style={styles.headerButton}>
            <Ionicons name="create-outline" size={24} color="#ffffff" />
          </Pressable>
        </View>
      </LinearGradient>

      {conversations.length === 0 ? (
        <EmptyState
          icon="chatbubbles-outline"
          title="No Messages Yet"
          description="Start a conversation by contacting a seller about a product you're interested in."
          actionLabel="Browse Products"
          onAction={() => router.push('/(tabs)')}
        />
      ) : (
        <FlatList
          data={conversations}
          keyExtractor={(item) => item.id}
          renderItem={renderConversation}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: insets.bottom + 100 },
          ]}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 24,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#ffffff',
  },
  headerButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  listContent: {
    padding: 20,
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  conversationContent: {
    flex: 1,
    marginLeft: 14,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  conversationName: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },
  conversationTime: {
    fontSize: 12,
  },
  productPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  productThumb: {
    width: 20,
    height: 20,
    borderRadius: 4,
    marginRight: 6,
  },
  productTitle: {
    fontSize: 12,
    flex: 1,
  },
  lastMessage: {
    fontSize: 14,
  },
  unreadBadge: {
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    marginLeft: 8,
  },
  unreadCount: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
});