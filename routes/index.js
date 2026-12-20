var express = require('express');
var fs = require('fs');
var path = require('path');
var multipart = require('connect-multiparty');
var client = require('../config/db');

var router = express.Router();

var uploadDir = path.join(__dirname, '../public/uploads');
var imageDir = path.join(__dirname, '../public/images');

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
if (!fs.existsSync(imageDir)) {
  fs.mkdirSync(imageDir, { recursive: true });
}

var multipartMiddleware = multipart({ uploadDir: uploadDir });

router.get('/', function (req, res) {
  client.query('SELECT * FROM book', function (err, results) {
    if (err) {
      console.log('select all 쿼리 문장에 오류가 있습니다.');
      console.log(err);
    } else {
      res.render('book_list', {
        title: '도서 목록 페이지',
        data: results
      });
    }
  });
});

router.get('/insert', function (req, res) {
  res.render('book_insert', {
    title: '도서추가'
  });
});

router.post('/insert', multipartMiddleware, function (req, res) {
  var body = req.body;
  var imgFile = req.files.image;

  if (imgFile && imgFile.size > 0) {
    var name = imgFile.name;
    var filePath = imgFile.path;
    var type = imgFile.type;

    if (type.indexOf('image') != -1) {
      var outputPath = path.join(imageDir, name);
      fs.rename(filePath, outputPath, function (err) {
        if (err) {
          console.log(err);
          return res.sendStatus(500);
        }

        client.query(
          'INSERT INTO book (title, author, publisher, pub_date, tot_page, isbn, price, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          [body.title, body.author, body.publisher, body.pub_date, body.tot_page, body.isbn, body.price, name],
          function (err) {
            if (err) {
              console.log('insert 쿼리 문장에 오류가 있습니다.');
              console.log(err);
            } else {
              res.redirect('/');
            }
          }
        );
      });
    } else {
      fs.unlink(filePath, function (err) {
        res.sendStatus(400);
      });
    }
  } else {
    res.sendStatus(404);
  }
});

router.get('/edit/:id', function (req, res) {
  client.query('SELECT * FROM book WHERE book_id = ?', [req.params.id], function (err, results) {
    if (err) {
      console.log('select id 쿼리 문장에 오류가 있습니다.');
      console.log(err);
    } else {
      res.render('book_edit', {
        title: '도서수정',
        data: results[0]
      });
    }
  });
});

router.post('/edit/:id', function (req, res) {
  var body = req.body;
  client.query(
    'UPDATE book SET title=?, author=?, publisher=?, pub_date=?, tot_page=?, isbn=?, price=? WHERE book_id=?',
    [body.title, body.author, body.publisher, body.pub_date, body.tot_page, body.isbn, body.price, req.params.id],
    function (err) {
      if (err) {
        console.log('update 쿼리 문장에 오류가 있습니다.');
        console.log(err);
      } else {
        res.redirect('/');
      }
    }
  );
});

router.get('/delete/:id', function (req, res) {
  client.query('DELETE FROM book_review WHERE book_id=?', [req.params.id], function (err) {
    if (err) {
      console.log('delete review 쿼리 문장에 오류가 있습니다.');
      console.log(err);
    } else {
      client.query('DELETE FROM book WHERE book_id=?', [req.params.id], function (err) {
        if (err) {
          console.log('delete 쿼리 문장에 오류가 있습니다.');
          console.log(err);
        } else {
          res.redirect('/');
        }
      });
    }
  });
});

module.exports = router;
