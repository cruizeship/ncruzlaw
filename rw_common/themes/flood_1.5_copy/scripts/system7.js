/*********************
- System7 drop-down menu system by Will Woodgate. Copyright - all rights reserved.
*********************/
var $ddm = jQuery.noConflict();
function system7(){

$ddm("#nav>ul>li>ul").hide();

$ddm("#nav li").hover(function(){
		$ddm(this).find('ul:first').css({visibility: "visible",display: "none"}).fadeIn(500);
		},function(){
		$ddm(this).find('ul:first').fadeOut(500);
		});



$ddm("#nav li").each(function (i) {
		i = i+1;
		$ddm(this).addClass("link"+i);
   });
   $ddm("#nav ul").each(function (i) {
   		i = i+1;
   		$ddm(this).addClass("list"+i);
   });
}

$ddm(function(){
	system7();
});



/*********************
Mega menu code
*********************/
var $jmm = jQuery.noConflict();
$jmm(document).ready(function () {
	$jmm('#megamenu>ul>li').hover(  
		function () {  
			$jmm('ul', this).fadeIn(500); 
		},   
		function () {
			$jmm('ul', this).fadeOut(500);          
		}  
	);  
});