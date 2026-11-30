import mongoose from 'mongoose';
import { AuditLog } from '../models/AuditLog.js';

const runtimeAuditLogs = [];
const MAX_FALLBACK_LOGS = 100;

export async function recordAudit({ action, actor = 'Admin Officer', entityType, entityId = null, count = 1, summary }) {
  const isDbReady = mongoose.connection.readyState === 1;
  const entry = {
    action,
    actor,
    entityType,
    entityId,
    count,
    summary,
    storageMode: isDbReady ? 'mongodb' : 'fallback',
    createdAt: new Date().toISOString()
  };

  if (isDbReady) {
    try {
      const saved = await AuditLog.create({
        action,
        actor,
        entityType,
        entityId,
        count,
        summary,
        storageMode: 'mongodb'
      });
      return saved.toJSON();
    } catch (err) {
      console.warn('AuditLog write notice:', err.message);
    }
  }

  runtimeAuditLogs.unshift({ id: `local-${Date.now()}`, ...entry });
  if (runtimeAuditLogs.length > MAX_FALLBACK_LOGS) {
    runtimeAuditLogs.length = MAX_FALLBACK_LOGS;
  }
  return entry;
}

export async function getRecentAuditLogs(limit = 40) {
  const isDbReady = mongoose.connection.readyState === 1;
  if (isDbReady) {
    try {
      const logs = await AuditLog.find()
        .sort({ createdAt: -1 })
        .limit(limit);
      return logs.map(doc => doc.toJSON());
    } catch (err) {
      console.warn('AuditLog read notice:', err.message);
    }
  }
  return runtimeAuditLogs.slice(0, limit);
}
