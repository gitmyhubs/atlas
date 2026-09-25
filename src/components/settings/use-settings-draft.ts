"use client"

import { useCallback, useState } from "react"

export function useSettingsDraft<T>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues)
  const [savedValues, setSavedValues] = useState<T>(initialValues)
  const isDirty = JSON.stringify(values) !== JSON.stringify(savedValues)

  const save = useCallback(() => {
    setSavedValues(values)
  }, [values])

  const cancel = useCallback(() => {
    setValues(savedValues)
  }, [savedValues])

  return { values, setValues, save, cancel, isDirty }
}
