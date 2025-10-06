import { Component } from '@angular/core';
import { CallInfo } from '../../models/call-info';
import { CommonModule, DatePipe } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-right-side',
  imports: [CommonModule , TranslatePipe],
  templateUrl: './right-side.component.html',
  styleUrl: './right-side.component.scss'
})
export class RightSideComponent {
  notes :string="العميل طلب تحديث فوري عن وضع الشحنة المتأخرة. تم الاتفاق على إرسال تحديثات عبر البريد الإلكتروني بشكل يومي حتى يتم حل المشكلة. العميل بدا غير راضٍ، لكنه تقبل الحل مؤقتًا على أن تتم المتابعة الحثيثة. العميل طلب تحديث فوري عن وضع الشحنة المتأخرة. تم الاتفاق على إرسال تحديثات عبر البريد الإلكتروني بشكل يومي حتى يتم حل المشكلة. العميل بدا غير راضٍ، لكنه تقبل الحل مؤقتًا على أن تتم المتابعة الحثيثة. العميل بدا غير راضٍ، لكنه تقبل الحل مؤقتًا على أن تتم المتابعة الحثيثة."
  callInfo!: CallInfo
  tags: string[] = [
    'صفقات',
    'خدمة العملاء',
    'صفقات',
    'خدمة العملاء',
    'صفقات',
    'خدمة العملاء',
    'صفقات'
  ];
  
  pOne:string ="استغرقت المكالمة مع العميل 25 دقيقة وركزت على مشكلات الفوترة التي واجهها العميل في الفاتورة الأخيرة. بدأ العميل بالتعبير عن إحباطه بسبب الرسوم الإضافية غير المبررة، وطالب بتوضيح حول السياسات المتبعة. خلال المكالمة، قام الموظف بشرح تفاصيل الفاتورة وأسباب الرسوم، وقدم اعتذارًا عن أي لبس قد حدث، مع الوعد بتصحيح الخطأ في الفاتورة التالية."
  pTwo:string ="تم تقديم اقتراح بإضافة خصم على الرسوم القادمة كتعويض، وقد قوبل الاقتراح بترحيب من العميل. كما تمت مراجعة سجلات العميل السابقة للتأكد من عدم تكرار المشكلة. في نهاية المكالمة، أعرب العميل عن رضاه بالإجراءات المتخذة وأكد أنه سيواصل التعامل مع الشركة بشرط تحسين التواصل مستقبلاً."
  constructor( private translate:TranslateService){
    this.callInfo = {
      date: new Date('2024-10-15T14:45:00'),
      time: ' 2024,02:45 ',
      phoneNumber: '+2001012345678',
      customerName: 'أشرف محمد رزق',
      customerImage: 'assets/images/user.png',
      department: 'خدمة العملاء',
      employeeName: 'مروان حسن كيلانى',
      employeeImage: 'assets/images/user.png',
      callDuration: '00:01:07',
      holdTime: '00:00:00',
    };
  }

  }

