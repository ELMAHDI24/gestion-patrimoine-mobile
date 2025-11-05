import React, { useEffect, useState } from 'react'
import { CameraView, Camera } from "expo-camera";
import useCameraStore from '@/app/camera_state';
import { Audio } from 'expo-av';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScannedIdButton } from '../scan/scanned-btn';

function CameraCmp() {
    const [scanned, setScanned] = useState(false)
    const [id, setId] = useState<null | string>()

    const { active, hasPermission, setPermission } = useCameraStore()

    useEffect(() => {
        const getCameraPermissions = async () => {
            const { status } = await Camera.requestCameraPermissionsAsync();
            if (status === "granted") {
                setPermission(true)
            }
        };
        getCameraPermissions();
    }, []);

    async function playSound() {
        const { sound } = await Audio.Sound.createAsync(require('@/assets/scanner.mp3')
        );
        await sound.playAsync();
    }

    const handleBarcodeScanned = ({ type, data }: {
        type: string
        data: string
    }) => {
        playSound()
        setScanned(true);
        setId(data)
    };


    if (hasPermission === false) return <Text>Grant Permission to the camera</Text>
    if (hasPermission === undefined) return <Text>Grant Permission to the camera</Text>
    return (
        <>
            {
                active &&
                <CameraView
                    onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
                    barcodeScannerSettings={{
                        barcodeTypes: ["qr", "pdf417", "aztec", "ean13", "ean8", "upc_e", "datamatrix", "code39", "code93", "itf14", "codabar", "code128", "upc_a"],
                    }}
                    style={
                        StyleSheet.absoluteFillObject
                    }
                    active={active}
                />
            }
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
        </>
    )
}

export default CameraCmp

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: "column",
        justifyContent: "center",
        position: 'relative'
    },
    floating: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)'
    }
});