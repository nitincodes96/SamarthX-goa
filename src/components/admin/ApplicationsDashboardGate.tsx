import React from 'react'
import type { ServerProps } from 'payload'
import { isAdmin } from '@/access/roles'
import ApplicationsWidget from './ApplicationsDashboardCard'

/** Job applications are Super Admin only, so the dashboard card is too. */
export default function ApplicationsDashboardGate({ user }: ServerProps) {
  return isAdmin(user) ? <ApplicationsWidget /> : null
}
