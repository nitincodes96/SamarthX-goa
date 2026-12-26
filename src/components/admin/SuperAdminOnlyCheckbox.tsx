'use client'

import React from 'react'
import { CheckboxField, useAuth } from '@payloadcms/ui'
import type { CheckboxFieldClientComponent } from 'payload'
import { isAdmin } from '@/access/roles'

/** A checkbox only super admins see; for everyone else it stays in the form, invisible. */
const SuperAdminOnlyCheckbox: CheckboxFieldClientComponent = (props) => {
  const { user } = useAuth()
  return isAdmin(user) ? <CheckboxField {...props} /> : null
}

export default SuperAdminOnlyCheckbox
