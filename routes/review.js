var express = require('express');
var client = require('../config/db');

var router = express.Router();

router.get('/:id', function (req, res) {
  client.query('SELECT * FROM book WHERE book_id = ?', [req.params.id], function (err, bookResults) {
    if (err) {
      console.log('select book 쿼리 문장에 오류가 있습니다.');
      console.log(err);
    } else {
      client.query('SELECT * FROM book_review WHERE book_id = ?', [req.params.id], function (err, reviewResults) {
        if (err) {
          console.log('select review 쿼리 문장에 오류가 있습니다.');
          console.log(err);
        } else {
          res.render('book_review', {
            title: '도서리뷰',
            book: bookResults[0],
            reviews: reviewResults
          });
        }
      });
    }
  });
});

router.post('/:id', function (req, res) {
  var body = req.body;
  client.query(
    'INSERT INTO book_review (writer, content, book_id) VALUES (?, ?, ?)',
    [body.writer, body.content, req.params.id],
    function (err) {
      if (err) {
        console.log('insert review 쿼리 문장에 오류가 있습니다.');
        console.log(err);
      } else {
        res.redirect('/review/' + req.params.id);
      }
    }
  );
});

module.exports = router;
