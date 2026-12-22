import { format } from 'date-fns'

export function formatDateString(dateString: string) {
  return format(new Date(dateString), 'yyyy년 MM월 dd일')
}
