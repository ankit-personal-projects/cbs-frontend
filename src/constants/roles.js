export const ROLES = Object.freeze({
  SUPER_ADMIN: 'SUPER_ADMIN',
  ADMIN: 'ADMIN',
  USER: 'USER',
  ADVISOR: 'ADVISOR'
})

export const ROLE_VALUES = Object.values(ROLES)

export const ROLE_CONFIG = {
  SUPER_ADMIN: {
    label: 'Super Admin',
    prefix: 'super-admin'
  },

  ADMIN: {
    label: 'Admin',
    prefix: 'admin'
  },

  USER: {
    label: 'User',
    prefix: 'user'
  },

  ADVISOR: {
    label: 'Advisor',
    prefix: 'advisor'
  }
}

export const CREATABLE_ROLES = [
  ROLES.ADMIN,
  ROLES.USER,
  ROLES.ADVISOR
]