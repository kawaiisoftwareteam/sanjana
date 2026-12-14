from django.contrib import admin

from .models import CandidateCV, EmployerInquiry, Job, SSWRegistration

admin.site.register(Job)
admin.site.register(CandidateCV)
admin.site.register(EmployerInquiry)


@admin.register(SSWRegistration)
class SSWRegistrationAdmin(admin.ModelAdmin):
    list_display = ('name', 'age', 'phone', 'created_at')
    search_fields = ('name', 'phone')
