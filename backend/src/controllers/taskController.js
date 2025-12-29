const Task = require('../models/taskModel');
const nodemailer = require('nodemailer');
const cron = require('node-cron');

let transporter;

(async () => {
  const testAccount = await nodemailer.createTestAccount();
  transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });
})();

exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
};

exports.createTask = async (req, res) => {
  const { title, description, assignedTo, dueDate } = req.body;
  try {
    const task = await Task.create({ title, description, assignedTo, dueDate });

    const info = await transporter.sendMail({
      from: '"Task Automation" <no-reply@task.com>',
      to: assignedTo,
      subject: 'New Task Assigned',
      text: `Task: ${title}\nDue: ${dueDate}`
    });

    console.log(nodemailer.getTestMessageUrl(info));

    res.status(201).json(task);
  } catch {
    res.status(400).json({ error: 'Task creation failed' });
  }
};

exports.updateTaskStatus = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(task);
  } catch {
    res.status(500).json({ error: 'Status update failed' });
  }
};

cron.schedule('* * * * *', async () => {
  const tasks = await Task.find({ status: 'pending' });
  for (const task of tasks) {
    const info = await transporter.sendMail({
      from: '"Task Automation" <no-reply@task.com>',
      to: task.assignedTo,
      subject: 'Task Reminder',
      text: `Reminder: ${task.title} due on ${task.dueDate.toDateString()}`
    });
    console.log(nodemailer.getTestMessageUrl(info));
  }
});
