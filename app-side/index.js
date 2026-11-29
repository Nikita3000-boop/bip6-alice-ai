import { BaseSideService } from '@zeppos/zml/base-side'

AppSideService(
  BaseSideService({
    onInit() {},
    onRequest(req, res) {
      if (req.method === 'ASK_AI') {
        fetch({
          url: 'https://alice-ai-scn1.onrender.com/ask',
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: req.params.question })
        })
          .then((response) => {
            const data = typeof response.body === 'string' ? JSON.parse(response.body) : response.body
            res(null, { answer: data.answer || 'Пустой ответ' })
          })
          .catch((err) => {
            res(null, { answer: 'Ошибка сети: ' + String(err) })
          })
      }
    }
  })
)
