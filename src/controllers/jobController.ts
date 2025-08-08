import { Request, Response } from 'express';
import { AppDataSource } from '../config/database';
import { Job } from '../entities/Job';

const jobRepository = AppDataSource.getRepository(Job);

export const getAllJobs = async (req: Request, res: Response) => {
  try {
    const jobs = await jobRepository.find({
      order: { createdAt: 'DESC' }
    });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching jobs', error });
  }
};

export const getJobById = async (req: Request, res: Response) => {
  try {
    const job = await jobRepository.findOne({
      where: { id: parseInt(req.params.id) }
    });
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching job', error });
  }
};

export const createJob = async (req: Request, res: Response) => {
  try {
    const newJob = jobRepository.create(req.body);
    const savedJob = await jobRepository.save(newJob);
    res.status(201).json(savedJob);
  } catch (error) {
    res.status(500).json({ message: 'Error creating job', error });
  }
};

export const updateJob = async (req: Request, res: Response) => {
  try {
    const job = await jobRepository.findOne({
      where: { id: parseInt(req.params.id) }
    });
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    jobRepository.merge(job, req.body);
    const updatedJob = await jobRepository.save(job);
    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({ message: 'Error updating job', error });
  }
};

export const deleteJob = async (req: Request, res: Response) => {
  try {
    const result = await jobRepository.delete(parseInt(req.params.id));
    
    if (result.affected === 0) {
      return res.status(404).json({ message: 'Job not found' });
    }
    
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting job', error });
  }
};