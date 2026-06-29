const prisma = require('../config/db');

const createApplication = async (req, res, next) => {
  const { company, job_title, job_desc, url, source, applied_at } = req.body;
  const user_id = req.user.id;

  try {
    const existing = await prisma.application.findFirst({
      where: { url, user_id }
    });
    if (existing) {
      return res.status(409).json({ success: false, error: 'already_applied' });
    }

    const application = await prisma.application.create({
      data: { company, job_title, job_desc, url, source, user_id,
        applied_at: applied_at ? new Date(applied_at) : new Date()
      }
    });

    res.status(201).json({ success: true, id: application.id });
  } catch (err) {
    next(err);
  }
};

const getAllApplications = async (req, res, next) => {
  try {
    const applications = await prisma.application.findMany({
      orderBy: { applied_at: 'desc' }
    });

    res.status(200).json({
      data: applications,
      total: applications.length
    });
  } catch (err) {
    next(err);
  }
};

const getApplicationById = async (req, res, next) => {
  const { id } = req.params;

  try {
    const application = await prisma.application.findUnique({
      where: { id: parseInt(id) }
    });

    if (!application) {
      return res.status(404).json({ error: 'not_found' });
    }

    res.status(200).json(application);
  } catch (err) {
    next(err);
  }
};

module.exports = { createApplication, getAllApplications, getApplicationById };