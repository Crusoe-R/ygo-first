import React from 'react';
import { Text, View } from "react-native";
import {
    Camera,
    useCameraDevice,
    useFrameProcessor,
} from "react-native-vision-camera";
import { useTextRecognition } from "react-native-vision-camera-text-recognition";

import "@/global.css";

export default function Index() {

  const device = useCameraDevice('back');
  const options = { language : 'latin' }
  const {scanText} = useTextRecognition(options)
  const frameProcessor = useFrameProcessor((frame) => {
    'worklet'
    const data = scanText(frame)
    console.log(data, 'data')
  }, [])

  return (
    <View className="flex-1 items-center pt-3 bg-stone-300">
      <Text className="text-blue-600 text-xl font-bold mb-2 border-2 border-indigo-600">Camera test.</Text>
      <View className="w-full flex-1 border-2 justify-center border-red-600">
        <>
      {!!device && (
        <Camera
          style={{ flex: 1 }}
          device={device}
          isActive
          mode={'recognize'}
          frameProcessor={frameProcessor}
        />
      )}
    </>
      </View>
    </View>
  );
}