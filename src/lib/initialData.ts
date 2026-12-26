import { createContext, useContext } from 'react'
import type { Post, PostSummary } from './posts'

/** Blog content already rendered into the page by the server, so the browser doesn't refetch it.
 *  `missingPost` is the slug of a post the server already looked for and didn't find. */
export type InitialData = { posts?: PostSummary[]; post?: Post; missingPost?: string }

export const InitialDataContext = createContext<InitialData>({})
export const useInitialData = () => useContext(InitialDataContext)
