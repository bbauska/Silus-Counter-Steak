/* /js/scripts.js in github Silus-Counter-Steak making silus-counter-steak.bauska.org */
/* July 13, 2026 = ## (## hours approx) */

let counter = 20000+28000+32000+10000+12200+7300+8750+21750+60000+50000+11119+38881+46500+13700+39800+15100+7900+9000+2500+20600+24900+3300+1800+14900+10000+20000+3300+16700+5350;

/* 20,000 from July 15 (7 hours - 1 day), 
     28,000 from July 16 (? hours - 1 day)
     32,000 from July 20 (10pm - July 21 to 3:32am - 1 day)
     10,000 7/24/26 - 90,000 running total
     12,200 8/3/26 - 102,200 running total
      7,300 8/25/26 to 8/26/26 - 109,500 running total to date
      8,750 9/5/2026 8:00pm to morning of 9/6/26 - 118,250 running total
     21,750 9/5/2026 5 hours 12am-5am - 140,000 running total
     60,000 9/6/26 7p - 5am 9/7/26 - 200,000 running total
     50,000 9/11/26 5pm - 3am - 250,000 running total
     11,119 9/12/26 6 - 7:30pm - 261,119 running total
     38,881 9/13/26 6pm - 4am - 300,000 running total
     46,500 9/19/26 7pm - 3am - 346,500 running total
     13,700 9/25/26 9pm - 10:30pm - 360,200 running total
     39,800 9/26/26 5-2:00am - 400,000 running total
     15,100 10/02/26 5 - 415,100 running total
     7,900 10/09/26 8-9:30pm running total = 423,000
     9,000 10/11/26 5-12am running total 432,000 
     2,500 10/16/2026 from 10:00pm-11:00pm 434,500
    20,600 10/17/2026 from 10:00pm-1:00am 455,100
    + 24,900 10/24/1015 3 hours 480,000
    + 3,300 11/7/26 new to6tal 483,300
    + 1,800 11/27/26 new total 485,100 
    + 14,900 12/06/2026 4:00pm total 500,000
    + 10,000 12/07/2026 total 510,000
    + 20,000 12/12/2026 total 530,000
    + 3,300 12/13/2026 total 533,300
    + 16,700 12/20/2026 total 550,000 
     + 5,350 12/29/2026 total 555,350
     all times are approximate. */

function count() {
  counter++;
  givenNumber = counter;
  output = givenNumber.toLocaleString('en-US'); 
  document.getElementById('number').innerHTML = output;
}
document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('clicker').onclick = count;
})
