import { Router } from 'express'

const router = Router()

router.get('/', (req, res) => {
  res.json({ message: 'user profile' })
})

router.get('/:id', (req, res) => {
  res.json({ message: 'got user by id', id: req.params.id })
})

router.put('/:id', (req, res) => {
  res.json({ message: 'updated user', id: req.params.id })
})

export default router
