export const BOOKS=`
select 
b.id,b.name nomi,b.price,b.imgurl,
c.name janr,
u.firstname || ' ' || u.lastname author,
u.created_at vaqt
from books b  
 join users u on u.id=b.user_id 
 join categories c on c.id=b.category_id
 where ($1 = 0 or b.category_id = $1)
 order by b.id 
 offset ($2-1)* $3
 limit $3;
`