import { useLoadUserQuery } from '@/Features/api/authApi'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { userLoggedIn } from '@/Features/api/authSlice'

export const useAuth = () => {
  const dispatch = useDispatch()

  const { user: reduxUser, isAuthenticated } = useSelector(state => state.auth)

  const {
    data,
    isLoading,
    isError,
    isFetching,
    refetch
  } = useLoadUserQuery(undefined, {
    skip: false,
    refetchOnMountOrArgChange: true,
    refetchOnFocus: true,
    refetchOnReconnect: true
  })

  useEffect(() => {
    if (data?.user) {
      dispatch(userLoggedIn({ user: data.user }))
    }
  }, [data])

  return {
    user: reduxUser || data?.user,
    isLoading,
    isError,
    isFetching,
    refetch
  }
}
