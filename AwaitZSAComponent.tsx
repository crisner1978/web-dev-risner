import { throwError } from '@/lib/exceptions'
import { JSX, Suspense } from 'react'

type AwaitZSAComponentProps<TData, TError extends Error> = {
  children: (result: NonNullable<TData>) => JSX.Element
  fallback?: JSX.Element
  name: string
  promise: Promise<[NonNullable<TData>, null] | [null, TError]>
}

export const AwaitZSAComponent = async <TData, TError extends Error>(props: AwaitZSAComponentProps<TData, TError>) => {
  const { promise, children, name, fallback } = props
  const [result, error] = await promise

  if (error) return <ZSAFailed name={name} error={error} />

  const awaitedResult = result || throwError('ZSA_ERROR', 'Awaited result is null')

  return (
    <Suspense fallback={fallback || <div className="text-gray-500">Loading {name}...</div>}>
      {children(awaitedResult)}
    </Suspense>
  )
}

function ZSAFailed({ name, error }: { name: string; error?: Error }) {
  return (
    <div className="flex flex-col items-start space-y-2 rounded border border-red-500 p-4">
      <span className="inline-flex items-center gap-x-1 whitespace-nowrap rounded bg-red-50 px-1.5 py-0.5 text-xs font-semibold text-red-800 ring-1 ring-red-600/20 dark:bg-red-400/10 dark:text-red-400 dark:ring-red-400/20 sm:py-1 sm:text-sm">
        {name} failed!
      </span>
      {error && (
        <pre className="max-w-full overflow-x-auto rounded bg-gray-100 p-2 text-sm text-gray-600">{error.message}</pre>
      )}
    </div>
  )
}
