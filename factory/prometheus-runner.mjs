#!/usr/bin/env node
/**
 * PROMETHEUS STUDIO // AI FACTORY ENGINE CLI PROTOTYPE
 * Resuelve URNs jerárquicos (proyecto.volumen.acto.escena.beat),
 * inyecta únicamente las fichas necesarias del Brain (Zero-Search Token Economy)
 * y verifica el contrato de los 4 Revisores en Paralelo + Approver Gate.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

function printStatus(project = 'avaratar', volume = 'andasulian_vol1') {
  const matrixPath = path.join(__dirname, project, volume, 'STATE_MATRIX.json');
  const brainPath = path.join(__dirname, project, '00_BRAIN', 'registry.json');
  const matrix = readJson(matrixPath);
  const brain = readJson(brainPath);

  console.log('====================================================================');
  console.log(` PROMETHEUS STUDIO // AI FACTORY STATUS`);
  console.log(` URN RAÍZ : ${matrix.urn} (${matrix.title})`);
  console.log(` BRAIN    : ${Object.keys(brain.characters).length} personajes | ${Object.keys(brain.factions).length} facciones | ${Object.keys(brain.locations).length} localizaciones`);
  console.log('====================================================================\n');

  for (const act of matrix.acts) {
    console.log(`[${act.status.padEnd(11)}] ${act.urn} -> ${act.title}`);
    for (const sce of act.scenes || []) {
      console.log(`  ├─ [${sce.status.padEnd(9)}] ${sce.urn} (${sce.title})`);
      for (const beat of sce.beats || []) {
        console.log(`  │    └─ [${beat.status.padEnd(10)}] ${beat.urn} (${beat.microact} | ${beat.time_window})`);
      }
    }
  }
}

function inspectUrn(urn) {
  const parts = urn.split('.');
  if (parts.length < 5) {
    console.error('Uso: inspect <proyecto>.<volumen>.<acto>.<escena>.<beat>');
    process.exit(1);
  }
  const [project, volume, act, scene, beat] = parts;
  const brainPath = path.join(__dirname, project, '00_BRAIN', 'registry.json');
  const packPath = path.join(__dirname, project, volume, '03_BEATS', `${act}.${scene}.${beat}.pack.json`);

  const brain = readJson(brainPath);
  const pack = readJson(packPath);

  console.log('====================================================================');
  console.log(` PROMETHEUS STUDIO // NODO DE INSPECCIÓN Y ENSAMBLAJE DE BEAT`);
  console.log(` URN     : ${pack.urn}`);
  console.log(` ESTADO  : ${pack.status} (${pack.microact} // ${pack.time_window_sec[0]}s - ${pack.time_window_sec[1]}s)`);
  console.log('====================================================================\n');

  console.log('1. [NODE_01_CONTEXT_RESOLVER] Entidades inyectadas desde 00_BRAIN:');
  console.log(`   - Estilo      : ${brain.styles[pack.context_injected.style]?.name}`);
  console.log(`   - Localización: ${brain.locations[pack.context_injected.location]?.name}`);
  for (const charId of pack.context_injected.characters) {
    console.log(`   - Personaje   : ${brain.characters[charId]?.name} (${charId})`);
  }

  console.log('\n2. [NODE_03_BUILDER] Guion y Prompts listos para Render:');
  console.log(`   - Acción      : ${pack.builder_payload.visual_action}`);
  for (const line of pack.builder_payload.dialogue) {
    console.log(`   - Diálogo     : [${line.speaker}] (${line.emotion}): "${line.text}"`);
  }
  console.log(`   - Keyframe AI : ${pack.builder_payload.prompts.keyframe_initial}`);
  console.log(`   - Motion AI   : ${pack.builder_payload.prompts.video_motion}`);

  console.log('\n3. [NODE_04_PARALLEL_REVIEWERS] Auditoría en Paralelo:');
  for (const [revId, revData] of Object.entries(pack.parallel_reviews)) {
    console.log(`   - ${revId.padEnd(20)}: [${revData.status}] (${revData.score}/100) -> ${revData.notes}`);
  }

  console.log(`\n4. [NODE_05_APPROVER_GATE] Veredicto Final: ${pack.approver_gate.verdict}`);
}

const [, , cmd = 'status', arg] = process.argv;
if (cmd === 'status') {
  printStatus();
} else if (cmd === 'inspect' && arg) {
  inspectUrn(arg);
} else {
  console.log('Comandos disponibles:\n  node factory/prometheus-runner.mjs status\n  node factory/prometheus-runner.mjs inspect <urn>');
}
