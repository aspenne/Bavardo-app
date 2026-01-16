import { Stack } from 'expo-router';
import * as Speech from 'expo-speech';
import { ExpoSpeechRecognitionModule, useSpeechRecognitionEvent } from 'expo-speech-recognition';
import { useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const [isListening, setIsListening] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [recognizing, setRecognizing] = useState(false);
  const [transcript, setTranscript] = useState('');

  useSpeechRecognitionEvent('start', () => setRecognizing(true));
  useSpeechRecognitionEvent('end', () => setRecognizing(false));
  useSpeechRecognitionEvent('result', (event) => {
    setTranscript(event.results[0]?.transcript);
  });
  useSpeechRecognitionEvent('error', (event) => {
    console.log('error code:', event.error, 'error message:', event.message);
  });

  const handleStart = async () => {
    const result = await ExpoSpeechRecognitionModule.requestPermissionsAsync();
    if (!result.granted) {
      console.warn('Permissions not granted', result);
      return;
    }
    // Start speech recognition
    ExpoSpeechRecognitionModule.start({
      lang: 'fr-FR',
      interimResults: true,
      continuous: false,
    });
  };

  const handleMicPress = () => {
    setIsListening(!isListening);
    // TODO: Implement voice recognition
  };

  const getCurrentDate = () => {
    const days = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    const months = [
      'janvier',
      'février',
      'mars',
      'avril',
      'mai',
      'juin',
      'juillet',
      'août',
      'septembre',
      'octobre',
      'novembre',
      'décembre',
    ];
    const now = new Date();
    return `${days[now.getDay()]} ${now.getDate()} ${months[now.getMonth()]}`;
  };

  const speak = () => {
    const thingToSay = 'Bonjour';
    const Voice = 'com.apple.ttsbundle.Thomas-compact';
    const options = {
      voice: Voice,
      pitch: 1.0,
      rate: 1.0,
    };
    console.log('Speaking:', thingToSay);
    Speech.speak(thingToSay, options);
  };

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  return (
    <View className="bg-background flex-1">
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View className="bg-primary px-lg py-md flex-row items-center justify-between">
        <View className="gap-sm flex-row items-center">
          <View className="h-8 w-8 items-center justify-center rounded-sm bg-white">
            <Text className="text-primary text-lg font-bold">🐢</Text>
          </View>
          <Text className="text-xl font-bold text-white">BAVARDO</Text>
        </View>
        <View className="items-end">
          <Text className="text-sm text-white">{getCurrentDate()}</Text>
          <Text className="text-lg font-semibold text-white">{getCurrentTime()}</Text>
        </View>
      </View>

      {/* Main Content */}
      <View className="px-lg pt-xl pb-md flex-1">
        {/* Message Bubble */}
        <View className="p-lg mb-lg rounded-2xl rounded-tl-none bg-gray-300 shadow-md">
          <Text className="text-primary text-xl leading-7">
            Appuyez sur le microphone{'\n'}pour me dire ce que vous souhaitez faire.
          </Text>
        </View>

        {/* Turtle Placeholder - Will add the actual turtle image later */}
        <View className="absolute bottom-[200px] left-0 h-48 w-48">
          {/* TODO: Add turtle image here */}
          <View className="bg-primary/10 h-full w-full items-center justify-center rounded-full">
            <Text className="text-6xl">🐢</Text>
          </View>
          <TouchableOpacity
            className="bg-primary/20 p-md mt-md cursor-pointer rounded-full"
            onPress={speak}>
            <Text className="text-center text-white">🔊 Parler</Text>
          </TouchableOpacity>
        </View>

        {/* Microphone Button */}
        <View className="flex-1 items-center justify-center">
          <TouchableOpacity
            onPress={handleMicPress}
            activeOpacity={0.8}
            className={`h-32 w-32 items-center justify-center rounded-full shadow-lg ${
              isListening ? 'bg-accent' : 'bg-primary'
            }`}>
            <Text className="text-5xl text-white">🎤</Text>
          </TouchableOpacity>
          {!recognizing ? (
            <TouchableOpacity onPress={handleStart} />
          ) : (
            <TouchableOpacity onPress={() => ExpoSpeechRecognitionModule.stop()} />
          )}
          <ScrollView>
            <Text>{transcript}</Text>
          </ScrollView>
        </View>

        {/* Help Text */}
        <View className="mb-md items-center">
          <Text className="text-center text-base text-gray-600">
            Vous pouvez dire : &quot;Regarder mes messages&quot;, &quot;Me rappeler mes rdv&quot;...
          </Text>
        </View>
      </View>

      {/* Bottom Navigation */}
      <View className="bg-background border-background-dark border-t-2">
        <View className="px-md py-sm gap-sm flex-row justify-around">
          {/* Accueil */}
          <TouchableOpacity
            onPress={() => setActiveTab('home')}
            className={`py-md flex-1 items-center justify-center rounded-xl ${
              activeTab === 'home' ? 'bg-accent' : 'bg-secondary'
            }`}>
            <Text className="mb-xs text-3xl text-white">🏠</Text>
            <Text className="text-base font-semibold text-white">Accueil</Text>
          </TouchableOpacity>

          {/* Messagerie */}
          <TouchableOpacity
            onPress={() => setActiveTab('messages')}
            className={`py-md flex-1 items-center justify-center rounded-xl ${
              activeTab === 'messages' ? 'bg-accent' : 'bg-secondary'
            }`}>
            <Text className="mb-xs text-3xl text-white">💬</Text>
            <Text className="text-base font-semibold text-white">Messagerie</Text>
          </TouchableOpacity>

          {/* Agenda */}
          <TouchableOpacity
            onPress={() => setActiveTab('agenda')}
            className={`py-md flex-1 items-center justify-center rounded-xl ${
              activeTab === 'agenda' ? 'bg-accent' : 'bg-secondary'
            }`}>
            <Text className="mb-xs text-3xl text-white">📅</Text>
            <Text className="text-base font-semibold text-white">Agenda</Text>
          </TouchableOpacity>

          {/* Jeux */}
          <TouchableOpacity
            onPress={() => setActiveTab('games')}
            className={`py-md flex-1 items-center justify-center rounded-xl ${
              activeTab === 'games' ? 'bg-accent' : 'bg-secondary'
            }`}>
            <Text className="mb-xs text-3xl text-white">🎲</Text>
            <Text className="text-base font-semibold text-white">Jeux</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
