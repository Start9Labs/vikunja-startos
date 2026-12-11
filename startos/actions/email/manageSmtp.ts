import { smtpPrefill } from '@start9labs/start-sdk'
import { storeJson } from '../../fileModels/store.json'
import { i18n } from '../../i18n'
import { sdk } from '../../sdk'

const { InputSpec, Value } = sdk

const advancedSpec = InputSpec.of({
  skipTlsVerify: Value.toggle({
    name: i18n('Skip TLS Verification'),
    description: i18n(
      'Disable certificate validation for the SMTP connection. Only enable if your SMTP server uses a self-signed certificate and you have verified it is trustworthy.',
    ),
    default: false,
  }),
  authType: Value.select({
    name: i18n('Auth Type'),
    description: i18n(
      'Use the mechanism your SMTP provider names, or Plain if it names none.\n- Plain: sends the username and password over the connection\n- Login: also sends the username and password, for servers that do not accept Plain\n- CRAM-MD5: proves the password without sending it, for servers that require it',
    ),
    default: 'plain',
    values: {
      plain: 'Plain',
      login: 'Login',
      'cram-md5': 'CRAM-MD5',
    },
  }),
})

const inputSpec = InputSpec.of({
  smtp: sdk.inputSpecConstants.smtpInputSpec,
  advanced: Value.object(
    {
      name: i18n('Advanced'),
      description: i18n(
        'Vikunja-specific SMTP options. Leave the defaults unless you know you need to change them.',
      ),
    },
    advancedSpec,
  ),
})

export const manageSmtp = sdk.Action.withInput(
  'manage-smtp',

  {
    name: i18n('Configure SMTP'),
    description: i18n(
      'Add SMTP credentials so Vikunja can send password reset emails, invitations, and reminders.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: i18n('Email'),
    visibility: 'enabled',
  },

  inputSpec,

  async ({ effects }) => {
    const store = await storeJson
      .read((s) => ({ smtp: s.smtp, advanced: s.smtpAdvanced }))
      .once()
    const smtp = store?.smtp ?? null
    // Optional action text fields reject empty strings.
    if (smtp?.selection === 'system') {
      smtp.value.customFrom = smtp.value.customFrom || null
    } else if (smtp?.selection === 'custom') {
      const credentials = smtp.value.provider.value
      credentials.password = credentials.password || null
    }
    const smtpValue = smtpPrefill(smtp)
    const advanced = store?.advanced ?? {
      skipTlsVerify: false,
      authType: 'plain' as const,
    }
    return {
      smtp: smtpValue,
      advanced,
    }
  },

  async ({ effects, input }) => {
    await storeJson.update(
      effects,
      (s) =>
        s && {
          ...s,
          // Only the selected SMTP mode retains credentials.
          smtp: input.smtp,
          smtpAdvanced: { ...s.smtpAdvanced, ...input.advanced },
        },
    )
  },
)
