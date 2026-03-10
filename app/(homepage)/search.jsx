import { View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import BackButton from '../../components/back-button'

const Search = () => {
  return (
    <SafeAreaView>
        <View>
            <BackButton />
        </View>
    </SafeAreaView>
  )
}

export default Search