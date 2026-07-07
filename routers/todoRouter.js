const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// 할일 전체 조회 (카테고리 필터 지원: GET /todos?category=goal)
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: '서버 오류', error: err.message });
  }
});

// 할일 생성
router.post('/', async (req, res) => {
  try {
    const { title, category } = req.body;
    const todo = await Todo.create({ title, category });
    res.status(201).json(todo);
  } catch (err) {
    res.status(400).json({ message: '생성 실패', error: err.message });
  }
});

// 할일 수정
router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, completed } = req.body;
    const todo = await Todo.findByIdAndUpdate(
      id,
      { title, completed },
      { new: true, runValidators: true }
    );
    if (!todo) return res.status(404).json({ message: '할일을 찾을 수 없습니다.' });
    res.json(todo);
  } catch (err) {
    res.status(400).json({ message: '수정 실패', error: err.message });
  }
});

// 할일 삭제
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) return res.status(404).json({ message: '할일을 찾을 수 없습니다.' });
    res.json({ message: '삭제되었습니다.' });
  } catch (err) {
    res.status(500).json({ message: '삭제 실패', error: err.message });
  }
});

module.exports = router;
