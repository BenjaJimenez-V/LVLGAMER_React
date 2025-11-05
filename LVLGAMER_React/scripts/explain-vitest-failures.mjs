import { exec } from 'node:child_process'

function stripAnsi(str) {
  // Eliminador básico de secuencias de escape ANSI
  return str.replace(/[\u001b\u009b][[\]()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g, '')
}

function analyzeFailure(text) {
  const out = { reason: 'Fallo', tips: [] }

  if (/Unable to find an element with the text:/i.test(text)) {
    out.reason = 'Texto no encontrado en el DOM'
    out.tips.push('Verifica que el texto coincida (mayúsculas/minúsculas, acentos)')
    out.tips.push('Si el texto se compone de varios nodos, usa un matcher por función')
  }
  if (/getByRole\(/i.test(text) || /role/i.test(text) && /Unable to find/i.test(text)) {
    out.reason = 'Rol accesible incorrecto o nombre accesible distinto'
    out.tips.push('Confirma el rol correcto (button, link, heading, etc.)')
    out.tips.push('Ajusta el name accesible o usa el rol correcto')
  }
  if (/expected .* to have a length of/i.test(text)) {
    out.reason = 'Longitud distinta a la esperada'
    out.tips.push('Actualiza la expectativa de longitud o los datos de entrada')
  }
  if (/Expected function not to throw/i.test(text) || /toThrow\(/i.test(text) && /threw/i.test(text)) {
    out.reason = 'La función lanzó un error inesperado'
    out.tips.push('Cambia la aserción a toThrow() o evita lanzar en ese caso')
  }
  if (/resolves\./i.test(text) && /rejected/i.test(text)) {
    out.reason = 'La promesa fue rechazada cuando se esperaba que resolviera'
    out.tips.push('Usa .rejects si esperas un rechazo o corrige la promesa para que resuelva')
  }
  if (/toBe\(/i.test(text) && /Expected.*Received/i.test(text)) {
    out.reason = 'Igualdad estricta no satisfecha'
    out.tips.push('Si son objetos/arrays, usa toEqual en lugar de toBe')
  }
  if (/findBy/i.test(text) && /timed out/i.test(text)) {
    out.reason = 'Búsqueda asíncrona expiró (timeout)'
    out.tips.push('Asegura que el elemento aparezca o usa un matcher que exista')
  }
  return out
}

function parseFailures(stdall) {
  const clean = stripAnsi(stdall)
  const sections = []
  const lines = clean.split('\n')
  let current = null
  for (const line of lines) {
    if (line.startsWith(' FAIL ') || line.startsWith('FAIL ')) {
      if (current) sections.push(current)
      current = { header: line.trim(), body: '' }
    } else if (current) {
      current.body += line + '\n'
    }
  }
  if (current) sections.push(current)

  return sections.map(sec => {
    const fileMatch = sec.header.match(/FAIL\s+([^\s]+)/) || sec.body.match(/\s+at\s+([^\s]+\.test\.[jt]sx?)/i)
    const file = fileMatch ? fileMatch[1] : 'desconocido'
    const analysis = analyzeFailure(sec.body)
    return { file, header: sec.header, reason: analysis.reason, tips: analysis.tips }
  })
}

async function run() {
  console.log('Ejecutando Vitest para analizar fallos...')
  const cmd = 'npm run test -- --run'
  exec(cmd, { maxBuffer: 10 * 1024 * 1024 }, (error, stdout, stderr) => {
    const all = (stdout || '') + '\n' + (stderr || '')
    const failures = parseFailures(all)

    if (!failures.length) {
      console.log('No se detectaron fallos. 👍')
      process.exit(0)
    }

    console.log('\nResumen de fallos (explicado):')
    for (const f of failures) {
      console.log(`\n- Archivo: ${f.file}`)
      console.log(`  Motivo: ${f.reason}`)
      if (f.tips.length) {
        console.log('  Sugerencias:')
        for (const tip of f.tips) console.log(`   • ${tip}`)
      }
    }

    process.exit(error ? error.code || 1 : 0)
  })
}

run().catch(err => {
  console.error('Error ejecutando el analizador:', err)
  process.exit(1)
})
