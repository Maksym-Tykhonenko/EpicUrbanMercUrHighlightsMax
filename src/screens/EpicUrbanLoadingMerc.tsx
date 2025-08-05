import EpicLoadingBT550K from '../components/EpicLoadingBT550K';
import React, { useLayoutEffect, useRef, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
import { View, Image, StyleSheet, Dimensions, Animated } from 'react-native';

const epicUrb_Onb_Key_For_User = 'epicUrb_onbo_hello_arded';
const epicUrb_UserDataDataData_Key_For_User = 'epicUrb_user_here';

const EpicLoaderUrban: React.FC = () => {
  
  const { updateUser } = useContext(UserContext);
  
  const epicUrbDimension = Dimensions.get('window');
  
  const navigation = useNavigation();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;



  useLayoutEffect(() => {
    let needOnboarding = false;
    (async () => {
      try {
        const epicUrb_devceIdent = await DeviceInfo.getUniqueId();
        const epicUrb_userKey = epicUrb_UserDataDataData_Key_For_User + epicUrb_devceIdent;
        const [onboarded, userData] = await Promise.all([
          AsyncStorage.getItem(epicUrb_Onb_Key_For_User),
          AsyncStorage.getItem(epicUrb_userKey)
        ]);
        if (userData) {
          await updateUser(JSON.parse(userData));
        } else if (!onboarded) {
          needOnboarding = true;
          await AsyncStorage.setItem(epicUrb_Onb_Key_For_User, 'true');
        }
      } catch {}
      //setTimeout(() => {
      //  navigation.replace(
      //    needOnboarding ? 'EpicUrbanOnboardingMerc' : 'EpicUrbanHomeGeneralMerc'
      //  );
      //}, 1907);
    })();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1200,
      useNativeDriver: true,
    }).start();
  }, [navigation, updateUser, fadeAnim]);

  return (
    <View style={styles.epicUrb_container}>
      <Image
        source={require('../assets/images/epicBackImg.png')}
        style={[
          StyleSheet.absoluteFillObject,
          { width: epicUrbDimension.width, height: epicUrbDimension.height }
        ]}
        resizeMode="cover"
      />
      <View style={[styles.epicUrb_loaderWrap, { top: epicUrbDimension.height * 0.19 }]}>
        <EpicLoadingBT550K />
      </View>
      <Animated.View style={{ opacity: fadeAnim }}>
        <Image
          source={require('../assets/icons/smallEpicIcon.png')}
          style={{
            width: epicUrbDimension.height * 0.14,
            height: epicUrbDimension.height * 0.14,
            alignSelf: 'center',
            borderRadius: epicUrbDimension.height * 0.019,
          }}
          resizeMode="stretch"
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  epicUrb_container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  epicUrb_loaderWrap: {
    position: 'absolute',
    alignSelf: 'center',
    zIndex: 10,
  },
});

export default EpicLoaderUrban;