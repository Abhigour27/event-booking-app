from django.contrib.auth.models import AbstractUser
from django.db import models


CATEGORIES = ['Cat 1', 'Cat 2', 'Cat 3']


class User(AbstractUser):
    is_admin = models.BooleanField(default=False)
    preferences = models.JSONField(default=list)  # list of category names user is interested in

    def __str__(self):
        return self.username
