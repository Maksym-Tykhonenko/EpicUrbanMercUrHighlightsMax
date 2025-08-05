import React, { useMemo, useState } from 'react';
import { View, Dimensions, ImageBackground, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import epicSlidesUrban from '../components/epicSlidesUrban';

const EpicUrbanOnboardingMerc: React.FC = () => {
  const navigation = useNavigation();
  const [epicCurrenttUrban, setEpicCurrenttUrban] = useState(0);
  const { width, height } = Dimensions.get('window');

  const epicGoNextUrban = () => {
    if (epicCurrenttUrban < epicSlidesUrban.length - 1) {
      setEpicCurrenttUrban(epicCurrenttUrban + 1);
    } else {
      navigation.replace && navigation.replace('EpicUrbanHomeGeneralMerc');
    }
  };

  const epicImageSource = useMemo(() => epicSlidesUrban[epicCurrenttUrban], [epicCurrenttUrban]);

  return (
    <View style={styles.epicRootUrban}>
      <View style={styles.epicbgWrapUrban}>
        <ImageBackground
          source={epicImageSource}
          style={{ width, height }}
          resizeMode="cover"
        >
        </ImageBackground>
      </View>
      <TouchableOpacity
        style={[
          styles.epicNextBtnUrban,
          {
            width: width * 0.25,
            height: height * 0.23,
            bottom: height * 0.01,
            right: width * 0.0480234,
          },
        ]}
        activeOpacity={0.7}
        onPress={epicGoNextUrban}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  epicRootUrban: {
    flex: 1,
    backgroundColor: '#111',
    justifyContent: 'flex-end',
  },
  epicbgWrapUrban: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  epicNextBtnUrban: {
    position: 'absolute',
    borderRadius: 6,
    zIndex: 10,
  },
});

export default EpicUrbanOnboardingMerc;