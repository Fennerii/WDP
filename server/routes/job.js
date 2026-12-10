const express = require('express');
const Job = require('../models/job');
const router = express.Router();

router

router.get('/getJob/:id', async (req, res) => {
  try {
    const job = await Job.getJob(req.params.id);
    res.send(job);
  } catch (err) {
    res.status(401).send({ message: err.message });
  }
})

router.post('/create', async (req, res) => {
  try {
    const job = await Job.createJob(req.body);
    res.send(job);
  } catch (err) {
    res.status(401).send({ message: err.message });
  }
})

router.put('/update/:id', async (req, res) => {
  try {
    const job = await Job.updateJob(req.params.id, req.body);
    res.send(job);
  } catch (err) {
    res.status(401).send({ message: err.message });
  }
})

router.delete('/delete/:id', async (req, res) => {
  try {
    await Job.deleteJob(req.params.id);
    res.send({ success: "Job deleted" });
  } catch (err) {
    res.status(401).send({ message: err.message });
  }
})

module.exports = router;