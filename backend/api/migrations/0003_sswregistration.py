from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('api', '0002_candidatecv'),
    ]

    operations = [
        migrations.CreateModel(
            name='SSWRegistration',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('name', models.CharField(max_length=200)),
                ('age', models.CharField(blank=True, max_length=20)),
                ('phone', models.CharField(max_length=100)),
                ('data', models.JSONField(default=dict)),
                ('created_at', models.DateTimeField(auto_now_add=True)),
            ],
            options={
                'ordering': ['-created_at', '-id'],
            },
        ),
    ]
