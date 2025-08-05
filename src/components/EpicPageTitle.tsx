import { Image, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
interface EpicPageTitleProps {
    setIsFullEpicPlace: (value: boolean) => void;
    epicOpenedPage: string;
    setEpicOpenedPage: (page: string) => void;
    dimensions: { width: number; height: number };
    isFullEpicPlace: boolean;
    basicWidth: number;
}

const EpicPageTitle: React.FC<EpicPageTitleProps> = ({
    dimensions,
    setIsFullEpicPlace,
    setEpicOpenedPage,
    epicOpenedPage,
    basicWidth,
    isFullEpicPlace,
}) => {
    const getEpicTitle = () => {
        switch (epicOpenedPage) {
            case 'Epic Info':
                return 'About App';
            case 'Epic Saved':
                return 'Saved Locations';
            case 'Recomended Place':
                return 'Recomended place';
            case 'Epic Gallery':
                return 'Photo locations';
            default:
                return 'Epic Home';
        }
    };

    const epicTitle = getEpicTitle();

    return (
        <SafeAreaView
            style={[
                styles.EpicSafeAreaUrban,
                { width: dimensions.width * basicWidth }
            ]}
        >
            <TouchableOpacity
                style={[
                    styles.EpicLeftBtnUrban,
                    {
                        width: dimensions.height * 0.07,
                        height: dimensions.height * 0.07,
                        borderRadius: dimensions.height * 0.5,
                        shadowOffset: { width: -dimensions.width * 0.01, height: dimensions.height * 0.01 },
                    }
                ]}
                onPress={() => {
                    if (epicOpenedPage === 'Epic Info') 
                    if (isFullEpicPlace && epicOpenedPage !== 'Epic Info') {
                        setIsFullEpicPlace(false);
                    } else setEpicOpenedPage('Epic Home');
                }}
            >
                <Image
                    source={require('../assets/icons/arrowLeftIcon.png')}
                    style={{
                        width: dimensions.height * 0.031,
                        height: dimensions.height * 0.031,
                    }}
                    resizeMode='contain'
                />
            </TouchableOpacity>

            <Text
                style={[
                    styles.EpicTitleUrban,
                    { fontSize: dimensions.height * 0.025 }
                ]}
            >
                {epicTitle}
            </Text>

            <TouchableOpacity
                style={{
                    width: dimensions.height * 0.07,
                    height: dimensions.height * 0.07,
                }}
                onPress={() => { }}
            >
            </TouchableOpacity>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    EpicSafeAreaUrban: {
        alignItems: 'center',
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignSelf: 'center',
    },
    EpicLeftBtnUrban: {
        alignItems: 'center',
        elevation: 5,
        backgroundColor: '#FFEB00',
        shadowColor: '#000',
        shadowOpacity: 0.7,
        shadowRadius: 3.84,
        justifyContent: 'center',
    },
    EpicTitleUrban: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default EpicPageTitle;