/**
 * Stored app entries that went out of date, corrected here until the stored text is.
 * Checked 2026-12-29 against ideal.nl, ov-chipkaart.nl, goflink.com, nrc.nl, sixt.nl and free2move.com.
 */
export const APP_CORRECTIONS = {
  iDEAL: {
    title: 'iDEAL / Wero',
    description:
      'Pay online through your Dutch bank. iDEAL is becoming Wero, so you may see either name. Webshops have until the end of 2027 to switch.',
    websiteLink: 'https://ideal.nl/naar-wero',
  },
  'OV-chipkaart': {
    title: 'OV-chipkaart (being replaced)',
    description:
      'The old public transport card. Anonymous cards are no longer sold since 1 July 2026. New here? Use your bank card or the OV-pas through OVpay.',
    websiteLink: 'https://www.ov-chipkaart.nl/reizen-met-de-ov-chipkaart',
  },
  'Flink / Gorillas': {
    title: 'Flink',
    websiteLink: 'https://www.goflink.com/shop/en-NL/',
  },
  'Sixt Share / ShareNow': {
    title: 'SIXT share / Free2move',
    websiteLink: 'https://www.sixt.com/share/netherlands/',
  },
}

export function correctApp(app) {
  const correction = APP_CORRECTIONS[String(app?.title ?? '').trim()]
  return correction ? { ...app, ...correction } : app
}
