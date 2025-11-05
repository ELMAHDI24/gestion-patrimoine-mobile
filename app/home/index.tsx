import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, Button, Pressable } from "react-native";
import { CameraView, Camera } from "expo-camera";
import { useRouter } from "expo-router";
import { TabBarIcon } from "@/components/navigation/TabBarIcon";
import { ScannedIdButton } from "@/components/scan/scanned-btn";
import { Ionicons } from "@expo/vector-icons";
import { Sound } from 'expo-av/build/Audio';
import { Audio } from 'expo-av';

export default function App() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const [id, setId] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    const getCameraPermissions = async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    };
    getCameraPermissions();
  }, []);

  const [sound, setSound] = useState<Sound | null>();

  async function playSound() {
    const { sound } = await Audio.Sound.createAsync(require('@/assets/scanner.mp3')
    );
    setSound(sound);
    await sound.playAsync();
  }

  useEffect(() => {
    return sound
      ? () => {
        sound.unloadAsync();
      }
      : undefined;
  }, [sound]);


  const handleBarcodeScanned = ({ type, data }: {
    type: string
    data: string
  }) => {
    playSound()

    setScanned(true);
    setId(data)
  };

  if (hasPermission === null) {
    return <Text>Requesting for camera permission</Text>;
  }
  if (hasPermission === false) {
    return <Text>No access to camera</Text>;
  }

  return (
    <View style={styles.container}>
      <CameraView
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr", "pdf417", "aztec", "ean13", "ean8", "upc_e", "datamatrix", "code39", "code93", "itf14", "codabar", "code128", "upc_a"],
        }}
        style={StyleSheet.absoluteFillObject}
      />
      {scanned && (
        <Pressable
          style={{
            top: '40%',
            backgroundColor: '#fff',
            width: 200,
            marginHorizontal: 'auto',
            padding: 10,
            borderRadius: 20,
          }}
          onPress={() => {
            setScanned(false),
              setId(null)
          }}>

          <View style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,

          }}>

            <Ionicons style={{
              color: '#3adaa2',
              fontSize: 20

            }}
              name="refresh"
            />
            <Text style={{
              color: '#3adaa2',
              fontSize: 16

            }}>re-scanner</Text>
          </View>
        </Pressable>
      )}

      {
        id &&
        <ScannedIdButton
          id={id}
        />

      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    position: 'relative',
  },
  floating: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)'
  }
});