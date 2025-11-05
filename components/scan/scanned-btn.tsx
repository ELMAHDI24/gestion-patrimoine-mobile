import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withRepeat,
    withSequence,
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { TabBarIcon } from '../navigation/TabBarIcon';
import { useEffect, useState } from 'react';

export function ScannedIdButton({
    id
}: {
    id: string | null
}) {
    const router = useRouter()
    const rotationAnimation = useSharedValue(0);





    rotationAnimation.value = withRepeat(
        withSequence(withTiming(25, { duration: 150 }), withTiming(0, { duration: 150 })),
        4 // Run the animation 4 times
    );

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{
            rotate: `${rotationAnimation.value}deg`,

        }],
    }));

    return (
        <Animated.View style={animatedStyle}>

            <Pressable style={{
                backgroundColor: '#3adaa2',
                width: 'auto',
                marginHorizontal: 'auto',
                padding: 15,
                borderRadius: 20,
                flexDirection: 'row',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: 10
            }}
                onPress={() => {
                    router.push(`/fiche?id=${id}`)
                }}

            >
                <Text style={{ color: '#fff' }} >{`Voir La fiche de ${id}`}</Text>
                <TabBarIcon name={'arrow-forward-outline'} color={'white'} />

            </Pressable>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    text: {
        fontSize: 28,
        lineHeight: 32,
        marginTop: -6,
    },
});
