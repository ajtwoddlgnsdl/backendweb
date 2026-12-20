create database if not exists Company;
use Company;

create table book (
    book_id int not null auto_increment primary key,
    title varchar(100) not null,
    author varchar(30) not null,
    publisher varchar(30) not null,
    pub_date date not null,
    tot_page int not null,
    isbn varchar(15) not null,
    price int not null,
    image varchar(100) not null
);

create table book_review (
    review_no int not null auto_increment primary key,
    writer varchar(30) not null,
    content varchar(500) not null,
    book_id int not null,
    foreign key (book_id) references book(book_id)
);

insert into book (title, author, publisher, pub_date, tot_page, isbn, price, image) values
('Node.js 디자인 패턴 바이블', 'Mario Casciaro', '영진닷컴', '2021-05-19', 648, '9788931464283', 32000, 'images.jpg'),
('Node.js 교과서', '조현영', '길벗', '2020-07-15', 648, '9791165212308', 32400, 'images.jpg');
