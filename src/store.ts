import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import type { Lead, Opportunity, Quote, Task } from './types'

const KEY = 'salesflow-state'
const saved = (() => { try { return JSON.parse(localStorage.getItem(KEY) ?? '{}') } catch { return {} } })()

// Slice CRUD genérico (Generics + createSlice + PayloadAction)
function crud<T extends { id: string }>(name: string, initial: T[] = []) {
  return createSlice({
    name,
    initialState: initial,
    reducers: {
      add: (s, a: PayloadAction<T>) => [...(s as T[]), a.payload],
      update: (s, a: PayloadAction<{ id: string; changes: Partial<T> }>) =>
        (s as T[]).map((i) => (i.id === a.payload.id ? { ...i, ...a.payload.changes } : i)),
      remove: (s, a: PayloadAction<string>) => (s as T[]).filter((i) => i.id !== a.payload),
    },
  })
}

export const leadsSlice = crud<Lead>('leads', saved.leads)
export const opportunitiesSlice = crud<Opportunity>('opportunities', saved.opportunities)
export const quotesSlice = crud<Quote>('quotes', saved.quotes)
export const tasksSlice = crud<Task>('tasks', saved.tasks)

export const store = configureStore({
  reducer: {
    leads: leadsSlice.reducer,
    opportunities: opportunitiesSlice.reducer,
    quotes: quotesSlice.reducer,
    tasks: tasksSlice.reducer,
  },
})
store.subscribe(() => localStorage.setItem(KEY, JSON.stringify(store.getState())))

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>()
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

// Selectores / estado derivado para el dashboard
export const selectMetrics = (s: RootState) => {
  const open = s.opportunities.filter((o) => !['ganada', 'perdida'].includes(o.stage))
  const sum = (xs: Opportunity[]) => xs.reduce((t, o) => t + o.value, 0)
  return {
    openCount: open.length,
    openValue: sum(open),
    wonValue: sum(s.opportunities.filter((o) => o.stage === 'ganada')),
    lostCount: s.opportunities.filter((o) => o.stage === 'perdida').length,
    pendingTasks: s.tasks.filter((t) => !t.done).length,
    unansweredQuotes: s.quotes.filter((q) => ['enviada', 'sin respuesta'].includes(q.status)).length,
  }
}
