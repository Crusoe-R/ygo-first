import { Text, View } from "react-native";

import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, TouchableOpacity } from 'react-native';

import "@/global.css";

export default function Index() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) {
    // Camera permissions are still loading.
    return (
    <View className="flex-1 items-center pt-3 bg-stone-300">
      <Text className="text-blue-600 text-xl font-bold mb-2">Camera test.</Text>
      </View>);
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View className="flex-1 items-center pt-3 bg-stone-300">
        <Text className="text-blue-600 text-xl font-bold mb-2">keene berechtigungn alla</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function toggleCameraFacing() {
    setFacing(current => (current === 'back' ? 'front' : 'back'));
  }

  return (
    <View className="flex-1 items-center pt-3 bg-stone-300"
    >
      <Text className="text-blue-600 text-xl font-bold mb-2 border-2 border-indigo-600">Camera test.</Text>

      <View className="w-full flex-1 border-2 justify-center border-red-600">
        <CameraView facing={facing} style={{ flex: 1 }}/>
      </View>
      <View className="w-full h-52 border-2 border-green-600">
          <TouchableOpacity onPress={toggleCameraFacing}>
            <Text >Flip Camera</Text>
          </TouchableOpacity>
        </View>
    </View>
  );
}