import { useContext } from 'react'
import { createContext } from 'react';

import rootStore from '@/stores/RootStore';

const useStore = () => useContext(createContext(rootStore))

export default useStore
