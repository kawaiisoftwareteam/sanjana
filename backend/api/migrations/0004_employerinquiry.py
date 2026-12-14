from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0003_sswregistration'),
    ]

    operations = [
        migrations.CreateModel(
            name='EmployerInquiry',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('company_name', models.CharField(max_length=200)),
                ('contact_person', models.CharField(blank=True, max_length=200)),
                ('email', models.CharField(max_length=200)),
                ('phone', models.CharField(blank=True, max_length=100)),
                ('industry', models.CharField(blank=True, max_length=120)),
                ('workers_needed', models.CharField(blank=True, max_length=50)),
                ('visa_type', models.CharField(blank=True, max_length=120)),
                ('data', models.JSONField(default=dict)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
            ],
            options={
                'ordering': ['-created_at', '-id'],
            },
        ),
    ]
