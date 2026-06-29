const validateApplication = (req, res, next) => {
  const { company, job_title, url } = req.body;

  if (!company || !job_title || !url) {
    return res.status(400).json({
      success: false,
      error: 'missing_required_fields'
    });
  }

  next();
};

module.exports = { validateApplication };