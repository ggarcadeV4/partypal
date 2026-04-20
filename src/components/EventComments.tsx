import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

interface Comment {
  id: string;
  user: string;
  initial: string;
  color: string;
  text: string;
  timeAgo: string;
  likes: number;
}

const MOCK_COMMENTS: Comment[] = [
  {
    id: 'c1',
    user: 'Jake M.',
    initial: 'J',
    color: '#00d4ff',
    text: 'Just got here, line is moving fast 🙌',
    timeAgo: '3m ago',
    likes: 5,
  },
  {
    id: 'c2',
    user: 'Sarah K.',
    initial: 'S',
    color: '#ff4d6a',
    text: 'DJ is going crazy rn 🔥🔥',
    timeAgo: '8m ago',
    likes: 12,
  },
  {
    id: 'c3',
    user: 'Mike R.',
    initial: 'M',
    color: '#ffa726',
    text: 'Parking is terrible, take an Uber trust me',
    timeAgo: '15m ago',
    likes: 8,
  },
  {
    id: 'c4',
    user: 'Ava T.',
    initial: 'A',
    color: '#00ff88',
    text: 'Anyone know if they have a cover charge?',
    timeAgo: '22m ago',
    likes: 2,
  },
];

interface Props {
  eventId: string;
}

export default function EventComments({ eventId }: Props) {
  const [comments, setComments] = useState<Comment[]>(MOCK_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const handlePost = () => {
    if (!newComment.trim()) return;
    const comment: Comment = {
      id: `c-${Date.now()}`,
      user: 'You',
      initial: 'U',
      color: '#00d4ff',
      text: newComment.trim(),
      timeAgo: 'just now',
      likes: 0,
    };
    setComments([comment, ...comments]);
    setNewComment('');
  };

  const toggleLike = (id: string) => {
    const next = new Set(likedIds);
    if (next.has(id)) {
      next.delete(id);
      setComments((prev) =>
        prev.map((c) => (c.id === id ? { ...c, likes: c.likes - 1 } : c))
      );
    } else {
      next.add(id);
      setComments((prev) =>
        prev.map((c) => (c.id === id ? { ...c, likes: c.likes + 1 } : c))
      );
    }
    setLikedIds(next);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>💬 Live Chat</Text>
        <Text style={styles.count}>{comments.length} messages</Text>
      </View>

      {/* Comment list */}
      {comments.map((comment) => (
        <View key={comment.id} style={styles.commentRow}>
          <View style={[styles.avatar, { borderColor: comment.color }]}>
            <Text style={[styles.avatarText, { color: comment.color }]}>
              {comment.initial}
            </Text>
          </View>
          <View style={styles.commentContent}>
            <View style={styles.commentHeader}>
              <Text style={styles.userName}>{comment.user}</Text>
              <Text style={styles.timeAgo}>{comment.timeAgo}</Text>
            </View>
            <Text style={styles.commentText}>{comment.text}</Text>
          </View>
          <Pressable
            style={styles.likeBtn}
            onPress={() => toggleLike(comment.id)}
          >
            <Text
              style={[
                styles.likeIcon,
                likedIds.has(comment.id) && styles.likeIconActive,
              ]}
            >
              {likedIds.has(comment.id) ? '❤️' : '🤍'}
            </Text>
            <Text
              style={[
                styles.likeCount,
                likedIds.has(comment.id) && styles.likeCountActive,
              ]}
            >
              {comment.likes}
            </Text>
          </Pressable>
        </View>
      ))}

      {/* Input */}
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Say something..."
          placeholderTextColor="#444"
          value={newComment}
          onChangeText={setNewComment}
          onSubmitEditing={handlePost}
          returnKeyType="send"
        />
        <Pressable
          style={[styles.sendBtn, !newComment.trim() && styles.sendBtnDisabled]}
          onPress={handlePost}
          disabled={!newComment.trim()}
        >
          <Text style={styles.sendBtnText}>→</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#14141f',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  count: {
    color: '#555',
    fontSize: 12,
  },
  commentRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#1a1a2e',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  avatarText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 3,
  },
  userName: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
  timeAgo: {
    color: '#444',
    fontSize: 11,
  },
  commentText: {
    color: '#bbb',
    fontSize: 13,
    lineHeight: 18,
  },
  likeBtn: {
    alignItems: 'center',
    paddingLeft: 10,
    paddingTop: 4,
  },
  likeIcon: {
    fontSize: 14,
  },
  likeIconActive: {},
  likeCount: {
    color: '#444',
    fontSize: 10,
    marginTop: 2,
  },
  likeCountActive: {
    color: '#ff4d6a',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#0d0d18',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#fff',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#1f1f33',
  },
  sendBtn: {
    backgroundColor: '#00d4ff',
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendBtnDisabled: {
    backgroundColor: '#1a1a2e',
  },
  sendBtnText: {
    color: '#000',
    fontSize: 18,
    fontWeight: '800',
  },
});
