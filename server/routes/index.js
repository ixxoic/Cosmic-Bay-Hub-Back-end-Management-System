module.exports = function (app) {
  app.get('/', (req, res) => {
    res.send('后端我来啦!')
  })
}