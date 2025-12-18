import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    FlatList,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
} from 'react-native';
import { Message } from '../types';

const ChatScreen = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Hello! How can I help you today?',
            sender: 'bot',
            timestamp: Date.now() - 10000,
        },
        {
            id: '2',
            text: 'I am looking for some information.',
            sender: 'user',
            timestamp: Date.now() - 5000,
        },
    ]);
    const [inputText, setInputText] = useState('');

    const handleSend = () => {
        if (inputText.trim() === '') return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: inputText.trim(),
            sender: 'user',
            timestamp: Date.now(),
        };

        setMessages((prevMessages) => [...prevMessages, newMessage]);
        setInputText('');

        // Simulate Bot Response
        setTimeout(() => {
            const botResponses = [
                "That's interesting! Tell me more.",
                "I see. How does that make you feel?",
                "Can you explain that in a different way?",
                "I'm here to listen.",
                "Why do you say that?",
                "That makes sense.",
                "Could you clarify?"
            ];
            const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];

            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: randomResponse,
                sender: 'bot',
                timestamp: Date.now(),
            };
            setMessages((prevMessages) => [...prevMessages, botMessage]);
        }, 1000);
    };

    const renderItem = ({ item }: { item: Message }) => {
        const isUser = item.sender === 'user';
        return (
            <View
                style={[
                    styles.messageContainer,
                    isUser ? styles.userMessageContainer : styles.botMessageContainer,
                ]}
            >
                <View
                    style={[
                        styles.bubble,
                        isUser ? styles.userBubble : styles.botBubble,
                    ]}
                >
                    <Text style={isUser ? styles.userText : styles.botText}>
                        {item.text}
                    </Text>
                </View>
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardAvoidingView}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0} // Adjust if needed with header
            >
                <FlatList
                    data={messages}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                />
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        value={inputText}
                        onChangeText={setInputText}
                        placeholder="Type a message..."
                        onSubmitEditing={handleSend}
                        returnKeyType="send"
                    />
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    keyboardAvoidingView: {
        flex: 1,
    },
    listContent: {
        padding: 16,
        paddingBottom: 80, // Space for input area
    },
    messageContainer: {
        marginBottom: 10,
        flexDirection: 'row',
    },
    userMessageContainer: {
        justifyContent: 'flex-end',
    },
    botMessageContainer: {
        justifyContent: 'flex-start',
    },
    bubble: {
        maxWidth: '80%',
        padding: 12,
        borderRadius: 20,
    },
    userBubble: {
        backgroundColor: '#007AFF', // Blue
        borderBottomRightRadius: 2,
    },
    botBubble: {
        backgroundColor: '#E5E5EA', // Light Gray
        borderBottomLeftRadius: 2,
    },
    userText: {
        color: '#fff',
        fontSize: 16,
    },
    botText: {
        color: '#000',
        fontSize: 16,
    },
    inputContainer: {
        padding: 10,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderTopColor: '#e0e0e0',
    },
    textInput: {
        backgroundColor: '#f0f0f0',
        borderRadius: 20,
        paddingHorizontal: 16,
        paddingVertical: 10,
        fontSize: 16,
    },
});

export default ChatScreen;
