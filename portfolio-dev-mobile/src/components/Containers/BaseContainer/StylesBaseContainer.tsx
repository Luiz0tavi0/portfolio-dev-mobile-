import { StyleSheet } from 'react-native';
import { COLORS } from '../../../constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 3,
    paddingTop: 15,
    paddingBottom: 15
  },
  containerHeader: {
    alignItems: 'center',
    width: '100%'
  },

  devName: {
    fontSize: 35,
    margin: 15,
    padding: 8,
    borderColor: COLORS.backgroundTextColor,
    borderWidth: 1,
    borderRadius: 4,
    color: COLORS.mainColor, fontWeight: 800, backgroundColor: COLORS.backgroundTextColor,
  }
})