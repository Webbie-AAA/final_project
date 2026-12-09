import { useState } from 'react'
import { View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, StyleSheet } from "react-native"
import Animated, { SlideInDown, Easing, FadeIn } from "react-native-reanimated"
import { SafeAreaView } from "react-native-safe-area-context"
import { useHeaderHeight } from "@react-navigation/elements"
import { useMemo } from "react";
import { useTheme, MD3Theme } from "react-native-paper";

const CHATBOT_API_URL = process.env.EXPO_PUBLIC_CHATBOT_API_URL;

export default function ChatBot() {
    const [question, setQuestion] = useState("")
    const [messages, setMessages] = useState<{ text: string; tasks?: any[]; sender: "user" | "bot" }[]>([])
    const [loading, setLoading] = useState(false)

    const headerHeight = useHeaderHeight()
    const theme = useTheme<MD3Theme>().colors;

        const styles = useMemo(
            () => createStyles(theme),
            [theme]
        );

    const sendMessage = async () => {
        const userQuestion = question
        setMessages(previous => [...previous, { text: userQuestion, sender: "user" }])
        setQuestion("")
        setLoading(true)

        try {
            console.log("CHATBOT_API_URL:", CHATBOT_API_URL);

            const response = await fetch(`${CHATBOT_API_URL}/chat/question`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ question: userQuestion })
            })

            const data = await response.json()
            setMessages(previous => [...previous, { text: data.answer, tasks: data.tasks, sender: "bot" }])

        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
        >

            <ScrollView
                style={styles.chatArea}
                contentContainerStyle={styles.messagesContainer}
                keyboardShouldPersistTaps="handled"
                keyboardDismissMode="on-drag"
            >

                {messages.length === 0 && (
                    <View style={styles.welcome}>
                        <Text style={styles.welcomeTitle}>
                            Hello!
                        </Text>
                        <Text style={styles.welcomeText}>
                            How can I help you today?
                        </Text>
                    </View>
                )}

                {messages.map((message, index) => (
                    <Animated.View
                        key={index}
                        entering={SlideInDown.easing(Easing.out(Easing.exp)).duration(400)}
                        style={[
                            styles.messageBubble,
                            message.sender === "user" ? styles.userBubble : styles.botBubble
                        ]}
                    >
                        <Text style={[
                        styles.messageText,
                        message.sender === "user" && styles.userMessageText
                    ]}>
                        {message.text}
                    </Text>

                        {message.tasks?.map((task, index) => (
                            <TouchableOpacity
                                key={task.task_id ?? index}
                                style={styles.taskCard}
                                onPress={() => {
                                    console.log("Selected task ID:", task.task_id);
                                }}
                            >
                                <Text style={styles.taskTitle}>
                                    {task.task_name}
                                </Text>
                                <Text style={styles.taskText}>
                                    Duration: {task.last_duration} minutes
                                </Text>

                                <Text style={styles.taskText}>
                                    Category: {task.category_name}
                                </Text>

                                <Text style={styles.taskText}>
                                    Subcategory: {task.subcategory_name}
                                </Text>
                            </TouchableOpacity>
                        ))}

                    </Animated.View>
                ))}

                {loading && (
                    <Animated.View entering={FadeIn.delay(450).duration(200)}>
                        <Text style={styles.loadingText}>
                            Thinking...
                        </Text>
                    </Animated.View>
                )}

            </ScrollView>

            
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Ask a question..."
                    placeholderTextColor={theme.onSurfaceVariant}
                    selectionColor={theme.primary}
                    value={question}
                    onChangeText={setQuestion}
                    multiline
                />

                <Pressable
                    style={[
                        styles.sendButton,
                        (loading || !question.trim()) &&
                            styles.sendButtonDisabled
                    ]}
                    onPress={sendMessage}
                    disabled={loading || !question.trim()}
                    accessibilityRole="button"
                    accessibilityLabel="Send message"
                >
                    <Text style={[
                        styles.sendIcon,
                        (loading || !question.trim()) &&
                            styles.sendIconDisabled
                    ]}>
                        ➤
                    </Text>
                </Pressable>
            </View>


        </KeyboardAvoidingView>
    );
}


const createStyles = (theme: MD3Theme["colors"]) =>
    StyleSheet.create({

        container: {
            flex: 1,
            backgroundColor: theme.background
        },

        header: {
            paddingTop: 20,
            paddingBottom: 20,
            paddingHorizontal: 20,
            backgroundColor: theme.surface,
            borderBottomWidth: 1,
            borderBottomColor: theme.outlineVariant
        },

        title: {
            fontSize: 28,
            fontWeight: "bold",
            color: theme.onSurface
        },

        subtitle: {
            fontSize: 16,
            color: theme.onSurfaceVariant,
            marginTop: 5
        },

        chatArea: {
            flex: 1,
            backgroundColor: theme.background
        },

        messagesContainer: {
            padding: 16,
            flexGrow: 1,
            justifyContent: "flex-start"
        },

        welcome: {
            alignItems: "center",
            marginTop: 80
        },

        welcomeTitle: {
            fontSize: 32,
            fontWeight: "bold",
            color: theme.primary,
            marginBottom: 10
        },

        welcomeText: {
            fontSize: 18,
            color: theme.onSurfaceVariant,
            textAlign: "center"
        },

        messageBubble: {
            padding: 16,
            borderRadius: 18,
            marginBottom: 12,
            maxWidth: "85%"
        },

        userBubble: {
            backgroundColor: theme.primaryContainer,
            alignSelf: "flex-end",
            borderBottomRightRadius: 4
        },

        botBubble: {
            backgroundColor: theme.elevation.level2,
            alignSelf: "flex-start",
            borderBottomLeftRadius: 4,
            borderWidth: 1,
            borderColor: theme.outlineVariant
        },

        messageText: {
            fontSize: 18,
            lineHeight: 26,
            color: theme.onSurface
        },

        userMessageText: {
            color: theme.onPrimaryContainer
        },

        loadingText: {
            color: theme.onSurfaceVariant,
            marginBottom: 12,
            fontSize: 16,
            fontStyle: "italic"
        },

        inputContainer: {
            flexDirection: "row",
            alignItems: "flex-end",
            backgroundColor: theme.surface,
            paddingHorizontal: 16,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: theme.outlineVariant
        },

        input: {
            flex: 1,
            backgroundColor: theme.elevation.level1,
            borderRadius: 20,
            borderWidth: 1,
            borderColor: theme.outlineVariant,
            paddingHorizontal: 16,
            paddingVertical: 12,
            fontSize: 18,
            minHeight: 48,
            maxHeight: 120,
            color: theme.onSurface
        },

        sendButton: {
            backgroundColor: theme.primary,
            width: 48,
            height: 48,
            borderRadius: 24,
            justifyContent: "center",
            alignItems: "center",
            marginLeft: 10
        },

        sendButtonDisabled: {
            backgroundColor: theme.surfaceDisabled
        },

        sendIcon: {
            color: theme.onPrimary,
            fontSize: 24,
            fontWeight: "bold"
        },

        sendIconDisabled: {
            color: theme.onSurfaceDisabled
        },

        taskCard: {
            backgroundColor: theme.elevation.level3,
            padding: 15,
            marginVertical: 8,
            borderRadius: 12,
            borderWidth: 1,
            borderColor: theme.outlineVariant
        },

        taskTitle: {
            fontSize: 18,
            fontWeight: "bold",
            color: theme.onSurface,
            marginBottom: 5
        },

        taskText: {
            fontSize: 16,
            lineHeight: 24,
            color: theme.onSurfaceVariant
        }

    });
