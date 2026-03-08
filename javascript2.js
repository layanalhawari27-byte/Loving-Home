// دالة لنقل المستخدم مباشرة إلى قسم الباقات مع حركة سلسة
function scrollToPackages(){
  document.getElementById("packages").scrollIntoView({
    behavior:"smooth"
  });
}

// دالة لفتح/إغلاق الإجابة في قسم الأسئلة الشائعة
function toggleFAQ(element){
  let text = element.nextElementSibling;
  if(text.style.display === "block"){
    text.style.display = "none";
  } else {
    text.style.display = "block";
  }
}

// دالة لمعالجة إرسال النموذج في قسم الاتصال
function submitForm(){
  alert("تم إرسال الرسالة بنجاح");
  return false; // منع إعادة تحميل الصفحة
}
